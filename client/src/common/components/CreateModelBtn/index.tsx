import { ArrowDownTrayIcon } from "@heroicons/react/24/outline";
import { ModalEnum, useModal } from "common/hooks/useModal";
import React, { FC, useState } from "react";
import { ConfirmModal } from "../ConfirmModal";

interface CreateModelBtnProps {
  handleCreate: (name: string) => void;
}

export const CreateModelBtn: FC<CreateModelBtnProps> = ({ handleCreate }) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="absolute top-0 right-0">
        <button onClick={() => setOpen(true)} className="p-5 text-lg">
          <ArrowDownTrayIcon className="h-10 w-10 text-white" />
        </button>
      </div>
      <ConfirmModal
        open={open}
        confirmText={"Give unique model name"}
        acceptFn={handleCreate}
        onClose={() => setOpen(false)}
        title={"Save custom modal"}
      />
    </>
  );
};
