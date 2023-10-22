// import LegProthesis from "pages/TestPage/TestPage";
import { ProsthesisLeg } from "features/prosthesisLeg/ProsthesisLeg";
import ProthesisArm from "features/prothesisArm/ProthesisArm";
import TestPage from "pages/TestPage/TestPage";
// import LegProthesis from "pages/ProthesisPageTest/ProthesisPage";
import { useParams } from "react-router-dom";

enum ProthesisPath {
  leg = "legId1",
  arm = "armId1",
}

const getProthesis = (modelId: string) => {
  switch (modelId) {
    case ProthesisPath.leg:
      return <ProsthesisLeg />;
    case ProthesisPath.arm:
      return <ProthesisArm />;
    default:
      return <div>TEST</div>;
  }
};

export const ProthesisPage = () => {
  let { modelId } = useParams();
  console.log(modelId, "path");
  return getProthesis(modelId);
  //   return <div>{getProthesis(path)}</div>;
};
