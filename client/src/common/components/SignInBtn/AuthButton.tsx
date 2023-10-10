import React, { FC } from "react";

interface AuthButtonProps {
  label: string;
  type: "button" | "reset" | "submit";
}
export const AuthButton: FC<AuthButtonProps> = ({ label, type }) => {
  return (
    <div>
      <button
        type={type}
        className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
      >
        {label}
      </button>
    </div>
  );
};
