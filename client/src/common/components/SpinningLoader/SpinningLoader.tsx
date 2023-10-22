import { Dna } from "react-loader-spinner";

type Props = {
  isLoading?: boolean;
};

const SpinningLoader = ({ isLoading }: Props) => {
  // if (isLoading) {
  //   return (
  //     <Dna
  //       visible={true}
  //       height="80"
  //       width="80"
  //       ariaLabel="dna-loading"
  //       wrapperStyle={{
  //         position: "absolute",
  //         right: "0",
  //         left: "0",
  //         top: "300",
  //         // bottom: "0",
  //         // "margin-left": "auto",
  //         // "margin-right": "auto",
  //         margin: "auto",
  //         "text-align": "center",
  //       }}
  //       wrapperClass="dna-wrapper"
  //     />
  //   );
  // }
  // return null;
  return (
    <Dna
      visible={true}
      height="80"
      width="80"
      ariaLabel="dna-loading"
      wrapperStyle={{
        position: "absolute",
        right: "0",
        left: "0",
        top: "300",
        // bottom: "0",
        // "margin-left": "auto",
        // "margin-right": "auto",
        margin: "auto",
        "text-align": "center",
      }}
      wrapperClass="dna-wrapper"
    />
  );
};

export default SpinningLoader;
