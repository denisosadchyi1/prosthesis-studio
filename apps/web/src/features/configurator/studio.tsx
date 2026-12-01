import { useRef } from 'react';
import { MODELS } from './catalog/models';
import { FinishPanel } from './panels/finish-panel';
import { ModelSwitcher } from './panels/model-switcher';
import { PartList } from './panels/part-list';
import { SaveDesign } from './panels/save-design';
import { Toolbar } from './panels/toolbar';
import type { CaptureApi } from './scene/capture';
import { Viewport, ViewportLoader } from './scene/viewport';
import { useConfigurator } from './store';

function ModelCredit() {
  const modelId = useConfigurator((state) => state.modelId);
  const { credit } = MODELS[modelId];
  return (
    <p className="px-1 text-[11px] leading-relaxed text-faint">
      Model “{credit.title}” by{' '}
      <a
        href={credit.authorUrl}
        target="_blank"
        rel="noreferrer"
        className="underline hover:text-muted"
      >
        {credit.author}
      </a>
      ,{' '}
      <a
        href={credit.licenseUrl}
        target="_blank"
        rel="noreferrer"
        className="underline hover:text-muted"
      >
        {credit.license}
      </a>
      . Materials reassigned.
    </p>
  );
}

export function Studio() {
  const captureRef = useRef<CaptureApi | null>(null);

  return (
    <div className="flex flex-col lg:grid lg:h-[calc(100dvh-4rem)] lg:grid-cols-[16.5rem_minmax(0,1fr)_21rem]">
      <section className="relative order-1 h-[58vh] min-h-80 bg-[radial-gradient(ellipse_at_50%_35%,#1b2430_0%,#0d1015_55%,#0a0b0e_100%)] lg:order-2 lg:h-auto">
        <Viewport captureRef={captureRef} />
        <ViewportLoader />
        <Toolbar captureRef={captureRef} />
      </section>

      <aside className="order-2 flex flex-col gap-6 border-line p-4 lg:order-1 lg:overflow-y-auto lg:border-r scrollbar-thin">
        <ModelSwitcher />
        <PartList />
        <div className="mt-auto">
          <ModelCredit />
        </div>
      </aside>

      <aside className="order-3 flex flex-col border-line lg:min-h-0 lg:border-l">
        <div className="flex-1 p-4 lg:overflow-y-auto scrollbar-thin">
          <FinishPanel />
        </div>
        <div className="border-t border-line p-4">
          <SaveDesign captureRef={captureRef} />
        </div>
      </aside>
    </div>
  );
}
