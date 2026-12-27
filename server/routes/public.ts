import { rooms } from '@/data/rooms';
import { enquirySchema, MIN_FILL_SECONDS } from '@/lib/validation/enquiry';
import { HttpError, type Route } from '../context';

export const publicRoutes: Route[] = [
  { method: 'get', path: '/health', role: 'public', limit: 'read', run: async () => ({ ok: true }) },
  {
    method: 'post',
    path: '/enquiries',
    role: 'public',
    limit: 'form',
    run: async ({ app, req }) => {
      const body = (req.body ?? {}) as Record<string, unknown>;
      // Robots get a normal answer, so they learn nothing.
      if (body.website || !(Number(body.filledInSeconds) >= MIN_FILL_SECONDS)) return { ok: true };

      const result = enquirySchema.safeParse(body);
      if (!result.success) throw new HttpError(400, 'Please check the form.');
      const enquiry = result.data;
      const room = enquiry.roomSlug ? rooms.find((item) => item.slug === enquiry.roomSlug) : undefined;
      if (enquiry.roomSlug && !room) throw new HttpError(400, 'Please check the form.');
      if (room && enquiry.adults + enquiry.children > room.capacity) throw new HttpError(400, 'Please check the form.');
      const yesterday = new Date(app.now() - 86_400_000).toISOString().slice(0, 10);
      if (enquiry.checkIn < yesterday) throw new HttpError(400, 'Please check the form.');

      await app.db.enquiry.create({ data: enquiry });
      try {
        await app.send({
          subject: `New enquiry: ${enquiry.checkIn} to ${enquiry.checkOut}`,
          replyTo: enquiry.email,
          text: [
            `Name: ${enquiry.name}`,
            `Email: ${enquiry.email}`,
            `Phone: ${enquiry.phone || '-'}`,
            `Dates: ${enquiry.checkIn} to ${enquiry.checkOut}`,
            `Guests: ${enquiry.adults} adults, ${enquiry.children} children`,
            `Room: ${room?.name.en ?? 'No preference'}`,
            `Offer: ${enquiry.offer ?? '-'}`,
            '',
            enquiry.message,
          ].join('\n'),
        });
      } catch (error) {
        // The enquiry is saved, so the guest did succeed. The team sees it in the admin.
        app.log.error({ reason: (error as Error).message }, 'Enquiry mail failed');
      }
      return { ok: true };
    },
  },
];
