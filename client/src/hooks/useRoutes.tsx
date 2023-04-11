import React from "react";
import { Switch, Route, Redirect } from "react-router-dom";

import { LinksPage } from "pages/LinksPage";
import CreatePage from "pages/CreatePage/CreatePage";
import { DetailPage } from "pages/DetailPage";
import { Auth } from "pages/Auth";
import { Profile } from "pages/Profile";
import { About } from "pages/About";
import { Login } from "pages/Login";
import CreateTeapotPage from "pages/CreateTeapotPage";
import { Contacts } from "pages/Contacts";

export const useRoutes = (isAuth) => {
  return (
    <>
      {isAuth ? (
        <Switch>
          <Route path="/" exact>
            <About />
          </Route>
          <Route path="/links" exact>
            <LinksPage />
          </Route>
          <Route path="/profile" exact>
            <Profile />
          </Route>
          <Route path="/sneakers" exact>
            <CreatePage />
          </Route>
          <Route path="/teapot" exact>
            <CreateTeapotPage />
          </Route>
          <Route path="/details/:id">
            <DetailPage />
          </Route>
          <Route path="/about">
            <About />
          </Route>
          <Route path="/contacts">
            <Contacts />
          </Route>
        </Switch>
      ) : (
        <Switch>
          <Route path="/" exact>
            <Auth />
          </Route>
          <Route path="/login">
            <Login />
          </Route>
          <Redirect to="/" />
        </Switch>
      )}
    </>
  );
};
