import { getLocale, getMessages } from 'next-intl/server';
import { Button } from '@/components/ui/Button';
import { ArchFrame } from '@/components/ui/ArchFrame';
import { ZelligePattern } from '@/components/ui/ZelligePattern';
import type { Messages } from '@/types/labels';

export default async function NotFound() {
  await getLocale();
  const ui = (await getMessages()) as unknown as Messages;

  return (
    <section data-hero className="relative flex min-h-[90svh] items-center overflow-hidden bg-indigo px-5 pb-20 pt-32 text-sand">
      <ZelligePattern opacity={0.07} size={84} className="text-brass" />
      <div className="relative mx-auto flex max-w-xl flex-col items-center text-center">
        <ArchFrame variant="horseshoe" aspect="3 / 4" outlined className="w-40">
          <div className="grid h-full w-full place-items-center bg-overlay font-heading text-5xl text-brass">404</div>
        </ArchFrame>
        <h1 className="mt-12 text-display-md">{ui.notFound.title}</h1>
        <p className="mt-5 text-lg text-sand/80">{ui.notFound.text}</p>
        <Button href="/" variant="light" shape="arch" icon="arrow" className="mt-10">
          {ui.notFound.cta}
        </Button>
      </div>
    </section>
  );
}
