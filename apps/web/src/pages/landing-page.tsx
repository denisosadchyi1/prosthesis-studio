import { ArrowRight, History, Layers, Sparkles } from 'lucide-react';
import { lazy, Suspense, type ReactNode } from 'react';
import { Link } from 'react-router';
import { MATERIAL_LIST } from '@/features/configurator/catalog/materials';
import { MODEL_LIST } from '@/features/configurator/catalog/models';
import { useSession } from '@/features/auth/api';
import { useMediaQuery } from '@/shared/lib/use-media-query';
import { buttonClass } from '@/shared/ui/button-class';

const Showcase = lazy(() => import('@/features/configurator/scene/showcase'));
const LIVE_PREVIEW_QUERY = '(min-width: 1024px) and (prefers-reduced-motion: no-preference)';

const PART_COUNT = MODEL_LIST.reduce((sum, model) => sum + model.parts.length, 0);

function Feature({
  icon,
  title,
  children,
}: {
  icon: ReactNode;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-line bg-panel/60 p-6">
      <div className="grid size-10 place-items-center rounded-xl bg-brand/10 text-brand [&_svg]:size-5">
        {icon}
      </div>
      <h3 className="mt-4 font-medium">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{children}</p>
    </div>
  );
}

/** A still frame from the studio: shown on small screens, with reduced motion, and while three.js loads. */
function HeroPoster() {
  return (
    <img
      src="/images/hero-hand.webp"
      alt="Myoelectric hand prosthesis rendered in the studio"
      width={720}
      height={720}
      className="absolute inset-[6%] size-[88%] object-contain [mask-image:radial-gradient(circle_closest-side,black_72%,transparent)]"
    />
  );
}

export function LandingPage() {
  const { data: user } = useSession();
  // The live preview costs ~300 KB of gzipped three.js; phones and reduced-motion users get the poster.
  const livePreview = useMediaQuery(LIVE_PREVIEW_QUERY);

  return (
    <main>
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.04)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_60%_40%,black_20%,transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="absolute top-1/4 right-[10%] size-[36rem] rounded-full bg-brand/10 blur-[120px]"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-6 pt-14 pb-20 lg:grid-cols-[1.05fr_1fr] lg:pt-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-panel/70 px-3 py-1 text-xs text-muted">
              <span className="size-1.5 rounded-full bg-brand" /> Real-time 3D in the browser
            </p>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              Design a prosthesis that feels like <span className="text-brand">yours</span>.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              Pick a model, then finish every part — socket, pylon, fingertips — in titanium, carbon
              fiber, silicone or wood. See it lit like a product shot, save it, and come back to it
              later.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/studio" className={buttonClass({ size: 'lg' })}>
                Open the studio <ArrowRight />
              </Link>
              <Link
                to={user ? '/designs' : '/register'}
                className={buttonClass({ size: 'lg', variant: 'secondary' })}
              >
                {user ? 'My designs' : 'Create a free account'}
              </Link>
            </div>
            <dl className="mt-12 grid max-w-md grid-cols-3 gap-6">
              {[
                [MODEL_LIST.length, 'models'],
                [PART_COUNT, 'configurable parts'],
                [MATERIAL_LIST.length, 'PBR materials'],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="sr-only">{label}</dt>
                  <dd className="text-2xl font-semibold">{value}</dd>
                  <dd className="text-xs text-muted">{label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative aspect-square w-full">
            <div
              aria-hidden="true"
              className="absolute inset-[8%] rounded-full border border-line bg-[radial-gradient(circle_at_50%_40%,#1b2430,transparent_70%)]"
            />
            {livePreview ? (
              <Suspense fallback={<HeroPoster />}>
                <Showcase modelId="myoelectric-hand" />
              </Suspense>
            ) : (
              <HeroPoster />
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-6 pb-20 md:grid-cols-3">
        <Feature icon={<Layers />} title="Real parts, not mesh fragments">
          The asset pipeline tags every mesh with the component it belongs to, so a finish lands on
          the whole socket or every fingertip at once.
        </Feature>
        <Feature icon={<Sparkles />} title="Physically based look">
          Clear-coated carbon weave, brushed metal normals, fabric sheen — rendered live with
          three.js and studio light formers.
        </Feature>
        <Feature icon={<History />} title="Undo, save, revisit">
          Full undo history while you work, thumbnails captured from the viewport, and designs
          stored privately in your account.
        </Feature>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="text-xl font-semibold tracking-tight">Start from a model</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {MODEL_LIST.map((model) => (
            <Link
              key={model.id}
              to={`/studio/${model.id}`}
              className="group flex items-center justify-between gap-6 rounded-2xl border border-line bg-panel p-6 transition-colors hover:border-brand/40"
            >
              <div>
                <h3 className="font-medium">{model.name}</h3>
                <p className="mt-1 text-sm text-muted">{model.summary}</p>
                <p className="mt-3 text-xs text-faint">{model.parts.length} configurable parts</p>
              </div>
              <ArrowRight className="size-5 shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-brand" />
            </Link>
          ))}
        </div>
      </section>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 text-xs text-faint sm:flex-row sm:justify-between">
          <p>Concept demo — not a medical device.</p>
          <p>
            3D models by{' '}
            {MODEL_LIST.map((model, index) => (
              <span key={model.id}>
                {index > 0 && ' and '}
                <a
                  href={model.credit.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="underline hover:text-muted"
                >
                  {model.credit.author}
                </a>
              </span>
            ))}{' '}
            (CC BY 4.0). Textures from ambientCG and 3dtextures.me (CC0).
          </p>
        </div>
      </footer>
    </main>
  );
}
