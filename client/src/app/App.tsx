import React from "react";

import { Header } from "common/components/Header";
import { HamburgerMenu } from "common/components/Menu";
import { Layout } from "common/components/UI";
import { ToastNotification } from "common/components/ToastNotification";

import { AuthContext } from "common/context/AuthContext";
import { useRoutes } from "common/hooks/useRoutes";
import { useAuth } from "common/hooks/auth.hook";

import "react-colorful/dist/index.css";
import { Container } from "../styles/styled";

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
      </Layout>
    </AuthContext.Provider>
  );
}

export default App;

