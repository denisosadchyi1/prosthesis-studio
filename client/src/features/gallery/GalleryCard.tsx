import React from "react";
import { NavLink } from "react-router-dom";
import { TrashIcon } from "@heroicons/react/24/outline";

type Props = {
  userId?: string;
  modelId: string;
  customModelId?: string;
  src: string;
  title: string;
  handleDelete?: (data: any) => Promise<any>;
};

export const GalleryCard = ({
  src,
  title,
  userId,
  modelId,
  customModelId,
  handleDelete,
}: Props) => {
  const generatePath = () => {
    let path = "prothesis";

    if (userId) path = path.concat("/", userId);
    if (modelId) path = path.concat("/", modelId);
    if (customModelId) path = path.concat("/", customModelId);

    return path;
  };

  const path = generatePath();

  return (
    <div className="overflow-hidden relative">
      <NavLink to={path}>
        <div className="flex flex-col items-center aspect-h-1 aspect-w-1 rounded-lg bg-gray-700 group-hover:opacity-75">
          {handleDelete && (
            <button
              className="absolute z-50 top-1.5 right-2.5 text-red-700"
              onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
                event.preventDefault();

                handleDelete({ userId, modelId, customModelId });
              }}
            >
              <TrashIcon className="h-7 w-7" />
            </button>
          )}
          <img src={src} alt={title} className="h-full" />
          <span className="text-white">{title}</span>
        </div>
      </NavLink>
    </div>
  );
};
