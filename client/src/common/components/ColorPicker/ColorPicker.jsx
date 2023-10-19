import React, { useEffect, useState } from "react";
import { SketchPicker } from "react-color";
import { HexColorPicker } from "react-colorful";
import { XMarkIcon } from "@heroicons/react/24/solid";
import { useSnapshot } from "valtio";

import state from "../../../features/prothesisArm/store";

const ColorPicker = () => {
  const snap = useSnapshot(state);
  const [currentObject, setCurrentObject] = useState();

  const handleClose = () => {
    state.isOpenColorPicker = false;
  };

  useEffect(() => {
    setCurrentObject(snap.currentObject);
  }, [snap.currentObject]);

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
      <div className="flex items-end">
        <button
          className="bg-orange-400 ml-auto flex items-center px-2 py-1.5 text-sm font-semibold text-white shadow-sm hover:bg-orange-300"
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
              console.log(currentObject, "____snap.currentObject____");
              state.colors[currentObject] = color;
              state.color = color;
            }}
          />
          {/* <div className="mt-7">
      <HexColorPicker
        className="picker"
        color={snap.items[snap.current]}
        onChange={(color) => (materialState.items[snapMaterial.current] = color)}
      />
    </div> */}
          <h1 className="text-slate-100 text-center font-bold">{snap.color}</h1>
        </div>
      </div>
    </div>
  );
};

export default ColorPicker;
