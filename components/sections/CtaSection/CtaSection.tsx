import Image from 'next/image';
import { BookButton } from '@/components/booking/BookButton';
import { ArchFrame } from '@/components/ui/ArchFrame';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { ZelligePattern } from '@/components/ui/ZelligePattern';
import { cn } from '@/lib/utils';
import type { ImageView } from '@/types';

export interface CtaSectionProps {
  eyebrow?: string;
  title?: string;
  text?: string;
  image?: ImageView;
  /** Label of the primary button (opens the BookingPanel). */
  ctaLabel?: string;
  secondary?: { label: string; href: string };
  className?: string;
}

/** Closing invitation: a large doorway arch with the image glowing inside it. */
export function CtaSection({
  eyebrow = 'Your room is waiting',
  title = 'Come and find the light',
  text,
  image,
  ctaLabel = 'Check availability',
  secondary,
  className,
}: CtaSectionProps) {
  return (
    <section className={cn('relative overflow-hidden bg-indigo py-24 text-sand md:py-32', className)}>
      <ZelligePattern opacity={0.07} size={84} className="text-brass" />
      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="order-last lg:order-none">
            <p className="eyebrow mb-5 flex items-center gap-3 text-brass">
              <span aria-hidden className="h-px w-8 bg-current opacity-70" />
              {eyebrow}
            </p>
            <h2 className="text-display-lg">{title}</h2>
            {text ? <p className="mt-6 max-w-lg text-lg leading-relaxed text-sand/80">{text}</p> : null}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <BookButton size="lg" shape="arch" variant="light" icon="arrow">
                {ctaLabel}
              </BookButton>
              {secondary ? (
                <Button href={secondary.href} variant="ghost" className="text-sand hover:bg-sand/10">
                  {secondary.label}
                </Button>
              ) : null}
            </div>
          </Reveal>

          {image ? (
            <Reveal delay={0.15}>
              <div className="relative mx-auto max-w-md">
                <div aria-hidden className="absolute -inset-10 rounded-full bg-glow/25 blur-3xl" />
                <ArchFrame variant="horseshoe" aspect="4 / 5" outlined>
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 1024px) 28rem, 90vw"
                    className="object-cover"
                  />
                </ArchFrame>
              </div>
            </Reveal>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
