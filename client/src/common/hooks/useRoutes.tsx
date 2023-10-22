import { Route, Routes } from "react-router-dom";

import { RegisterPage } from "pages/Register";
import { Profile } from "pages/Profile";
import { About } from "pages/About";
import { Login } from "pages/Login";
import { MyModelsPage } from "pages/MyModels";
import { D3ModelsPage } from "pages/D3ModelsPage";

import { Layout } from "common/components/Layout/Layout";
import { paths as routePaths } from "common/routes/routes";
import { RequireAuth } from "common/hoc/RequireAuth";
import { HomePage } from "pages/HomePage/HomePage";
import { ProthesisPage } from "pages/ProthesisPage/ProthesisPage";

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
      <Route
        path={homePath}
        element={
          <RequireAuth isAuth={isAuth}>
            <Layout />
          </RequireAuth>
        }
      >
        <Route
          index
          element={
            <RequireAuth isAuth={isAuth}>
              <HomePage />
            </RequireAuth>
          }
        />
        <Route
          path={profilePath}
          element={
            <RequireAuth isAuth={isAuth}>
              <Profile />
            </RequireAuth>
          }
        />
        <Route
          path={aboutPath}
          element={
            <RequireAuth isAuth={isAuth}>
              <About />
            </RequireAuth>
          }
        />
        {/* <Route
          path={myModelsPath}
          element={
            <RequireAuth isAuth={isAuth}>
              <MyModelsPage />
            </RequireAuth>
          }
        /> */}
        <Route
          path={myModelsPath}
          element={
            <RequireAuth isAuth={isAuth}>
              <MyModelsPage />
            </RequireAuth>
          }
        >
          <Route path="prothesis/:userId/:modelId/:customModelId" element={<ProthesisPage />} />
        </Route>
        <Route
          path={_3dModelsPath}
          element={
            <RequireAuth isAuth={isAuth}>
              <D3ModelsPage />
            </RequireAuth>
          }
        >
          <Route path="prothesis/:modelId" element={<ProthesisPage />} />
        </Route>
      </Route>
      <Route path={loginPath} element={<Login />} />
      <Route path={registerPath} element={<RegisterPage />} />
    </Routes>
  );
};
