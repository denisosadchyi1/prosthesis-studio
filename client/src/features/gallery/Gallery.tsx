import { Input } from "antd";
import { GalleryCard } from "./GalleryCard";

type Props = {
  modelsIcon?: {
    path: string;
    icon: string;
    name: string;
  }[];
};

const images = [
  {
    name: "Prothesis Hand",
    icon: "/images/yubnoic_hand.jpeg",
    path: "prothesis/armId1",
  },
  {
    name: "Prothesis Leg",
    icon: "/images/leg_prothesis_image.jpeg",
    path: "prothesis/legId1",
  },
  {
    name: "Prothesis Arm",
    icon: "/images/arm_prothesis_image.jpeg",
    path: "prothesis/armId1",
  },
];

export const Gallery = ({ modelsIcon = images }: Props) => {
  return (
    <div className="w-80 flex flex-col overflow-y-auto p-2">
      <div className="py-2">
        <Input className="w-full" />
      </div>
      <div className="grid grid-cols-1 gap-3 border-l border-gray-900 sm:mx-0">
        {modelsIcon.map((item) => (
          <GalleryCard path={item.path} src={item.icon} title={item.name} />
        ))}
      </div>
    </div>
  );
};
