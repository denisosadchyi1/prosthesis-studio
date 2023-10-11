// import LegProthesis from "pages/TestPage/TestPage";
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
      return <TestPage />;
    case ProthesisPath.arm:
      return <TestPage />;
    default:
      return <div>TEST</div>;
  }
};

export const ProthesisPage = () => {
  let { path } = useParams();
  console.log(path, "path");
  return <div>{getProthesis(path)}</div>;
  //   return <div>{getProthesis(path)}</div>;
};
