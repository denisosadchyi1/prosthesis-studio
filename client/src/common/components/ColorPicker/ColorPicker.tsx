import React, { useEffect, useState } from "react";
import { SketchPicker } from "react-color";
import { HexColorPicker } from "react-colorful";
import { XMarkIcon } from "@heroicons/react/24/solid";
import { useSnapshot } from "valtio";

// import state from "../../../features/prothesisArm/store";

type Props = {
  snap: any;
  state: any;
};

const ColorPicker = ({ snap, state }: Props) => {
  console.log(snap, "snap");
  // const snap = useSnapshot(state);
  const [currentObject, setCurrentObject] = useState(snap.currentObject);

  const handleClose = () => {
    state.isOpenColorPicker = false;
  };

  useEffect(() => {
    setCurrentObject(snap.currentObject);
  }, [snap.currentObject, snap]);

  return (
    // <div className="absolute left-full ml-3">
    //   <SketchPicker
    //     color={snap.color}
    //     disableAlpha
    //     // onChange={(color) => (state.color = color.hex)}
    //     onChange={(color) => (state.colors[snap.currentObject] = color.hex)}
    //   />
    // </div>
    <div className="absolute right-[300px] top-[150px] ml-3 bg-slate-600">
      <div className="flex items-end w-full bg-gray-700">
        <button
          type="button"
          className="flex items-center rounded-md ml-auto bg-white/10 px-2.5 py-1.5 text-sm font-semibold text-white shadow-sm hover:bg-white/20"
          onClick={handleClose}
        >
          <span className="mr-1">Close</span>
          <XMarkIcon className="h-5 w-5 text-red-900 font-bold" />
        </button>
      </div>
      <div>
        <div>
          <HexColorPicker
            className="picker"
            color={snap.color}
            onChange={(color) => {
              state.colors[currentObject] = color;
              state.color = color;
            }}
          />
          <h1 className="text-slate-100 text-center font-bold">{snap.color}</h1>
        </div>
      </div>
    </div>
  );
};

export default ColorPicker;
