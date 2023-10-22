import { Outlet, useNavigate, useParams } from "react-router-dom";
import { Gallery } from "features/gallery/Gallery";
import React from "react";
import ProthesisArm from "features/prothesisArm/ProthesisArm";
import { useDeleteModelMutation, useGetModelsQuery } from "app/api/model.api";
import { useAuth } from "common/hooks/auth.hook";
import { paths } from "common/routes/routes";

export const MyModelsPage = () => {
  const { userId } = useAuth();
  const {
    data = [],
    isLoading,
    isError,
    isFetching,
  } = useGetModelsQuery({
    userId,
  });
  const [deleteModel] = useDeleteModelMutation();
  const navigate = useNavigate();

  const onDeleteCard = async (data: any) => {
    try {
      await deleteModel(data);

      navigate(`/${paths.myModelsPath}`);
    } catch (err) {
      console.log(err);
    }
  };

  const dataPath = data.map((item) => ({
    icon: item.icon,
    name: item.name,
    userId,
    modelId: item.modelId,
    customModelId: item._id.toString(),
  }));

  return (
    <div className="relative flex w-full h-full overflow-hidden">
      <Gallery modelsIcon={dataPath} handleDelete={onDeleteCard} />
      {/* <ProthesisArm /> */}
      <Outlet />
    </div>
  );
};
