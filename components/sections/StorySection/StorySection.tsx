import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { ImageReveal } from '@/components/ui/ImageReveal';
import { Reveal } from '@/components/ui/Reveal';
import { ZelligePattern } from '@/components/ui/ZelligePattern';
import { cn } from '@/lib/utils';
import type { ImageView } from '@/types';

export interface StoryStat {
  value: string;
  label: string;
}

export interface StorySectionProps {
  eyebrow?: string;
  title?: string;
  paragraphs?: string[];
  signature?: string;
  stats?: StoryStat[];
  /** Two images: a tall arched one and a smaller offset one. */
  images?: ImageView[];
  cta?: { label: string; href: string };
  /** Put the images on the inline-end side. */
  reverse?: boolean;
  /** Use the alternate plaster tone. */
  tone?: 'default' | 'alt';
  id?: string;
  className?: string;
}

/** Editorial story block with an asymmetric image composition and mashrabiya light. */
export function StorySection({
  eyebrow = 'Welcome',
  title = 'A house built around its light',
  paragraphs = [
    'Behind an unmarked cedar door, the alley falls away and a courtyard of orange trees opens to the sky.',
  ],
  signature,
  stats = [],
  images = [],
  cta,
  reverse = false,
  tone = 'default',
  id,
  className,
}: StorySectionProps) {
  const [primary, secondary] = images;

  return (
    <section
      id={id}
      className={cn(
        'plaster mashrabiya-light overflow-hidden py-24 md:py-36',
        tone === 'alt' && 'plaster-alt',
        className,
      )}
    >
      <ZelligePattern opacity={0.04} size={110} className="text-ink" fade />
      <Container className="relative">
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
          {/* Image composition */}
          <div className={cn('relative lg:col-span-6', reverse && 'lg:order-last')}>
            <div className="relative ms-0 w-[82%] lg:w-[78%]">
              {primary ? (
                <ImageReveal
                  src={primary.src}
                  alt={primary.alt}
                  arch="round"
                  aspect="3 / 4"
                  outlined
                  sizes="(min-width: 1024px) 38vw, 80vw"
                />
              ) : null}
            </div>
            {secondary ? (
              <div className="absolute -bottom-10 end-0 w-[46%] border-[6px] border-canvas shadow-2xl lg:-bottom-16">
                <ImageReveal
                  src={secondary.src}
                  alt={secondary.alt}
                  aspect="4 / 5"
                  delay={0.3}
                  sizes="(min-width: 1024px) 22vw, 45vw"
                />
              </div>
            ) : null}
          </div>

          {/* Text */}
          <div className={cn('lg:col-span-6', reverse ? 'lg:pe-12' : 'lg:ps-12')}>
            <Reveal>
              <p className="eyebrow mb-5 flex items-center gap-3">
                <span aria-hidden className="h-px w-8 bg-current opacity-60" />
                {eyebrow}
              </p>
              <h2 className="text-display-md">{title}</h2>
            </Reveal>
            <div className="mt-8 space-y-6 text-lg leading-relaxed text-ink-soft">
              {paragraphs.map((p, i) => (
                <Reveal key={i} delay={0.1 * (i + 1)}>
                  <p
                    className={cn(
                      i === 0 &&
                        'first-letter:float-start first-letter:me-3 first-letter:font-heading first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-accent-text',
                    )}
                  >
                    {p}
                  </p>
                </Reveal>
              ))}
            </div>
            {signature ? <p className="mt-8 font-heading text-2xl italic text-ink">{signature}</p> : null}

            {stats.length > 0 ? (
              <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-line pt-8">
                {stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col-reverse">
                    <dt className="mt-1 text-sm leading-snug text-ink-soft">{stat.label}</dt>
                    <dd className="font-heading text-4xl text-accent-text md:text-5xl">{stat.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}

            {cta ? (
              <Button href={cta.href} variant="outline" icon="arrow" className="mt-10">
                {cta.label}
              </Button>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
