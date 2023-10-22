import React, { Suspense } from "react";
import Leg from "./canvasLeg";
import { SpinnerLoader } from "common/components/UI";
import SpinningLoader from "common/components/SpinningLoader/SpinningLoader";
import state from "./store";
import { useSnapshot } from "valtio";

export const ProsthesisLeg = () => {
  const snap = useSnapshot(state);
  console.log(state, "state");
  setTimeout(() => {
    state.isLoading = false;
  }, 15000);

  return (
    <>
      <Suspense fallback={<SpinningLoader isLoading={state.isLoading} />}>
        {/* <Suspense fallback={<SpinningLoader />}> */}
        <Leg />
      </Suspense>
    </>
  );
  // return <Leg />;
};
