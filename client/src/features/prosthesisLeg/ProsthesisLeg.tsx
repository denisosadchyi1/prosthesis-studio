import React, { Suspense, lazy } from "react";
// import Leg from "./canvasLeg";
import { SpinnerLoader } from "common/components/UI";
import SpinningLoader from "common/components/SpinningLoader/SpinningLoader";
import state from "./store";
import { useSnapshot } from "valtio";

const Leg = lazy(() => import("./canvasLeg"));

export const ProsthesisLeg = () => {
  const snap = useSnapshot(state);
  console.log(state, "state");
  setTimeout(() => {
    state.isLoading = false;
  }, 15000);

  return (
    <div className="w-full h-full bg-gray-900">
      <Suspense fallback={<SpinningLoader />}>
        <Leg />
      </Suspense>
    </div>
  );
};
