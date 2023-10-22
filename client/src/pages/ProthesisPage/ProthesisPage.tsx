// import LegProthesis from "pages/TestPage/TestPage";
import { ProsthesisLeg } from "features/prosthesisLeg/ProsthesisLeg";
import ProthesisArm from "features/prothesisArm/ProthesisArm";
import TestPage from "pages/TestPage/TestPage";
// import LegProthesis from "pages/ProthesisPageTest/ProthesisPage";
import { useParams } from "react-router-dom";

enum ProthesisPath {
  leg = "leg",
  arm = "arm",
}

const getProthesis = (path: string) => {
  switch (path) {
    case ProthesisPath.leg:
      return <ProsthesisLeg />;
    case ProthesisPath.arm:
      return <ProthesisArm />;
    default:
      return <div>TEST</div>;
  }
};

export const ProthesisPage = () => {
  let { path } = useParams();
  console.log(path, "path");
  return getProthesis(path);
  //   return <div>{getProthesis(path)}</div>;
};
