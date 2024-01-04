import { Input } from "antd";
import { GalleryCard } from "./GalleryCard";

type Props = {
  modelsIcon?: {
    userId?: string;
    modelId: string;
    customModelId?: string;
    icon: string;
    name: string;
  }[];
  handleDelete?: (data: any) => Promise<any>;
};

const images = [
  {
    name: "Prothesis Hand",
    icon: "/images/yubnoic_hand.jpeg",
    modelId: "armId1",
  },
  {
    name: "Prothesis Leg",
    icon: "/images/leg_prothesis_image.jpeg",
    modelId: "legId1",
  },
  // {
  //   name: "Prothesis Arm",
  //   icon: "/images/arm_prothesis_image.jpeg",
  //   modelId: "armId1",
  // },
];

export const Gallery = ({ modelsIcon = images, handleDelete }: Props) => {
  console.log(modelsIcon, "modelsIcon");
  return (
    <div className="max-w-xs w-full flex flex-col overflow-y-auto p-2">
      <div className="py-2">
        <Input className="w-full" />
      </div>
      <div className="grid grid-cols-1 gap-3 border-l border-gray-900 sm:mx-0">
        {modelsIcon.map((item) => (
          <GalleryCard
            modelId={item.modelId}
            userId={item.userId}
            customModelId={item.customModelId}
            src={item.icon}
            handleDelete={handleDelete}
            title={item.name}
          />
        ))}
      </div>
    </div>
  );
};
