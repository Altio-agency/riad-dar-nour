import * as z from 'zod';
import { offers } from '@/data/offers';
import { rooms } from '@/data/rooms';
import { HttpError, type Route } from '../context';
import { hashPassword } from '../crypto';
import { newPasswordSchema } from './account';

const PAGE = 25;
const statuses = ['new', 'answered', 'closed'] as const;
const isoDate = z.iso.date();

function parse<T>(schema: z.ZodType<T>, value: unknown): T {
  const result = schema.safeParse(value);
  if (!result.success) throw new HttpError(400, 'Please check what you entered.');
  return result.data;
}

const listQuery = z.object({
  status: z.enum(statuses).optional(),
  page: z.coerce.number().int().min(1).max(10_000).default(1),
});

export const manageRoutes: Route[] = [
  {
    method: 'get',
    path: '/admin/enquiries',
    role: 'staff',
    limit: 'admin',
    run: async ({ app, req }) => {
      const { status, page } = parse(listQuery, req.query);
      const [total, items] = await Promise.all([
        app.db.enquiry.count({ where: { status } }),
        app.db.enquiry.findMany({
          where: { status },
          orderBy: { createdAt: 'desc' },
          take: PAGE,
          skip: (page - 1) * PAGE,
        }),
      ]);
      return { items, total, pages: Math.max(1, Math.ceil(total / PAGE)) };
    },
  },
  {
    method: 'patch',
    path: '/admin/enquiries/:id',
    role: 'staff',
    limit: 'admin',
    run: async ({ app, req, audit }) => {
      const data = parse(
        z.object({ status: z.enum(statuses).optional(), note: z.string().max(180).optional() }),
        req.body,
      );
      const id = String(req.params.id);
      const changed = await app.db.enquiry.updateMany({ where: { id }, data });
      if (!changed.count) throw new HttpError(404, 'Not found.');
      await audit('enquiry updated', id);
      return { ok: true };
    },
  },
  {
    method: 'delete',
    path: '/admin/enquiries/:id',
    role: 'owner',
    limit: 'admin',
    run: async ({ app, req, audit }) => {
      const id = String(req.params.id);
      const gone = await app.db.enquiry.deleteMany({ where: { id } });
      if (!gone.count) throw new HttpError(404, 'Not found.');
      await audit('enquiry deleted', id);
      return { ok: true };
    },
  },
  {
    method: 'get',
    path: '/admin/catalog',
    role: 'owner',
    limit: 'admin',
    run: async ({ app }) => {
      const [roomRows, offerRows] = await Promise.all([
        app.db.roomOverride.findMany(),
        app.db.offerOverride.findMany(),
      ]);
      return {
        rooms: rooms.map((room) => {
          const row = roomRows.find((item) => item.slug === room.slug);
          return {
            slug: room.slug,
            name: room.name.en,
            priceCents: row?.priceCents ?? room.price * 100,
            visible: row?.visible ?? true,
          };
        }),
        offers: offers.map((offer) => {
          const row = offerRows.find((item) => item.slug === offer.slug);
          return {
            slug: offer.slug,
            name: offer.title.en,
            validTo: row?.validTo ?? offer.validTo,
            visible: row?.visible ?? true,
          };
        }),
      };
    },
  },
  {
    method: 'put',
    path: '/admin/rooms/:slug',
    role: 'owner',
    limit: 'admin',
    run: async ({ app, req, audit }) => {
      const slug = String(req.params.slug);
      if (!rooms.some((room) => room.slug === slug)) throw new HttpError(404, 'Not found.');
      // Prices are shown without cents, so only whole amounts are allowed.
      const data = parse(
        z.object({ priceCents: z.number().int().min(100).max(10_000_000).multipleOf(100), visible: z.boolean() }),
        req.body,
      );
      if (!data.visible) {
        const hidden = await app.db.roomOverride.count({ where: { visible: false, slug: { not: slug } } });
        if (hidden >= rooms.length - 1) throw new HttpError(400, 'At least one room must stay visible.');
      }
      await app.db.roomOverride.upsert({ where: { slug }, create: { slug, ...data }, update: data });
      await audit('room changed', slug);
      return { ok: true };
    },
  },
  {
    method: 'put',
    path: '/admin/offers/:slug',
    role: 'owner',
    limit: 'admin',
    run: async ({ app, req, audit }) => {
      const slug = String(req.params.slug);
      if (!offers.some((offer) => offer.slug === slug)) throw new HttpError(404, 'Not found.');
      const data = parse(z.object({ validTo: isoDate, visible: z.boolean() }), req.body);
      await app.db.offerOverride.upsert({ where: { slug }, create: { slug, ...data }, update: data });
      await audit('offer changed', slug);
      return { ok: true };
    },
  },
  {
    method: 'get',
    path: '/admin/users',
    role: 'owner',
    limit: 'admin',
    run: async ({ app }) =>
      app.db.user.findMany({
        select: { id: true, email: true, role: true, totpEnabled: true, createdAt: true },
        orderBy: { createdAt: 'asc' },
      }),
  },
  {
    method: 'post',
    path: '/admin/users',
    role: 'owner',
    limit: 'admin',
    run: async ({ app, req, audit }) => {
      const input = parse(
        z.object({
          email: z.string().trim().toLowerCase().pipe(z.email().max(180)),
          password: newPasswordSchema,
          role: z.enum(['staff', 'owner']),
        }),
        req.body,
      );
      if (await app.db.user.findUnique({ where: { email: input.email } }))
        throw new HttpError(409, 'This person already has an account.');
      await app.db.user.create({
        data: {
          email: input.email,
          role: input.role,
          passwordHash: await hashPassword(input.password),
          mustChange: true,
        },
      });
      await audit('account created', input.email);
      return { ok: true };
    },
  },
  {
    method: 'delete',
    path: '/admin/users/:id',
    role: 'owner',
    limit: 'admin',
    run: async ({ app, req, user, audit }) => {
      const id = String(req.params.id);
      if (id === user.id) throw new HttpError(400, 'You cannot delete your own account.');
      const person = await app.db.user.findUnique({ where: { id } });
      if (!person) throw new HttpError(404, 'Not found.');
      await app.db.user.delete({ where: { id } });
      await audit('account deleted', person.email);
      return { ok: true };
    },
  },
  {
    method: 'get',
    path: '/admin/audit',
    role: 'owner',
    limit: 'admin',
    run: async ({ app }) =>
      app.db.auditLog.findMany({
        select: { id: true, createdAt: true, actor: true, action: true, target: true },
        orderBy: { createdAt: 'desc' },
        take: 100,
      }),
  },
];
