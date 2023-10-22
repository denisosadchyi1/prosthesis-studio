// @ts-nocheck
import { Suspense } from "react";
import ProthesisHand from "./canvasArm";
import SpinningLoader from "common/components/SpinningLoader/SpinningLoader";
import state from "./store";

const ProthesisArm = (props) => {
  setTimeout(() => {
    state.isLoading = false;
  }, 15000);

  return (
    <>
      <Suspense fallback={<SpinningLoader isLoading={state.isLoading} />}>
        {/* <Suspense fallback={<SpinningLoader />}> */}
        <ProthesisHand />
      </Suspense>
    </>
  );
  // return <Leg />;
  // return <CanvasModel />;
};

export default ProthesisArm;
