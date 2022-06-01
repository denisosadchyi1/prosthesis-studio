import React from "react";

import { Header } from "components/Header";
import { HamburgerMenu } from "components/Menu";
import { Layout } from "components/UI";
import { ToastNotification } from "components/ToastNotification";

import { AuthContext } from "context/AuthContext";
import { useRoutes } from "hooks/useRoutes";
import { useAuth } from "hooks/auth.hook";

import "react-colorful/dist/index.css";
import { Container } from "./styled";
import { Portal } from "components/Portal/Portal";

interface IUserData {
  token?: string;
  userId?: string;
}

function App() {
  const { login, logout, token, userId } = useAuth();
  const userData: IUserData = JSON.parse(localStorage.getItem("userData"));
  const isAuthenticated =
    userData && userData.userId && userData.token ? true : false;
  const routes = useRoutes(isAuthenticated);
  // const test = document.querySelector('lil-gui allow-touch-styles root autoPlace closed');
  // console.log(test, "test");
  return (
    <AuthContext.Provider
      value={{
        token,
        userId,
        login,
        logout,
        isAuthenticated,
      }}
    >
      {isAuthenticated && <HamburgerMenu />}
      {isAuthenticated && <Header />}
      <Layout id="app-root">
        <Container>{routes}</Container>
        <ToastNotification />
        {/* <Portal children={<HamburgerMenu />} /> */}
      </Layout>
    </AuthContext.Provider>
  );
}

export default App;
function useHistory() {
  throw new Error("Function not implemented.");
}

