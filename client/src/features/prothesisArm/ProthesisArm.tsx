// // @ts-nocheck
// import { Suspense, lazy } from "react";
// // import ProthesisHand from "./canvasArm";
// import SpinningLoader from "common/components/SpinningLoader/SpinningLoader";
// import state from "./store";
// import { useGetModelByIdQuery } from "app/api/model.api";
// import { useParams } from "react-router-dom";
// import { useSnapshot } from "valtio";

// const ProthesisHand = lazy(() => import("./canvasArm"));

// const ProthesisArm = (props) => {
//   const snap = useSnapshot(state);
//   const params = useParams();
//   const { isLoading, isFetching } = useGetModelByIdQuery();
//   // setTimeout(() => {
//   //   state.isLoading = false;
//   // }, 15000);

//   console.log(snap.isLoading, "snap.isLoading ");

//   return (
//     <Suspense fallback={<SpinningLoader isLoading={isFetching || isLoading} />}>
//       <ProthesisHand />
//     </Suspense>
//   );
// };

// export default ProthesisArm;

// @ts-nocheck
import { Suspense, lazy } from "react";
// import ProthesisHand from "./canvasArm";
import SpinningLoader from "common/components/SpinningLoader/SpinningLoader";
import { useGetModelByIdQuery } from "app/api/model.api";
import { useSnapshot } from "valtio";
import state from "./store";

const ProthesisHand = lazy(() => import("./canvasArm"));

const ProthesisArm = (props) => {
  const snap = useSnapshot(state);
  const { isLoading, isFetching } = useGetModelByIdQuery();

  setTimeout(() => (state.isLoading = false), 3000);

  return (
    <Suspense fallback={<SpinningLoader />}>
      <ProthesisHand />
    </Suspense>
    // <>
    //   {state.isLoading ? (
    //     <SpinningLoader />
    //   ) : (
    //     <Suspense fallback={<SpinningLoader />}>
    //       <ProthesisHand />
    //     </Suspense>
    //   )}
    // </>
  );
};

export default ProthesisArm;
