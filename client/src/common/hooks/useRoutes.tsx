import { Route, Routes } from "react-router-dom";

import { RegisterPage } from "pages/Register";
import { Profile } from "pages/Profile";
import { About } from "pages/About";
import { Login } from "pages/Login";
import { MyModelsPage } from "pages/MyModels";
import { D3ModelsPage } from "pages/D3ModelsPage";

import { Layout } from "common/components/Layout/Layout";
import { paths as routePaths } from "common/routes/routes";

export const useRoutes = (isAuth) => {
  const {
    homePath,
    profilePath,
    aboutPath,
    loginPath,
    registerPath,
    _3dModelsPath,
    myModelsPath,
  } = routePaths;

  return (
    <Routes>
      <Route path={homePath} element={<Layout />}>
        <Route path={profilePath} element={<Profile />} />
        <Route path={aboutPath} element={<About />} />
        <Route path={_3dModelsPath} element={<MyModelsPage />} />
        <Route path={myModelsPath} element={<D3ModelsPage />} />
      </Route>
      <Route path={loginPath} element={<Login />} />
      <Route path={registerPath} element={<RegisterPage />} />
    </Routes>
  );
};
