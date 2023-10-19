import "react-colorful/dist/index.css";
import { useSelector } from "redux-root-state";

import { ToastNotification } from "common/components/ToastNotification";
import { AuthContext } from "common/context/AuthContext";
import { useRoutes } from "common/hooks/useRoutes";
import { useAuth } from "common/hooks/auth.hook";
import { Provider } from "react-redux";
import { store } from "./store";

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
    <Provider store={store}>
      <AuthContext.Provider
        value={{
          token,
          userId,
          login,
          logout,
          isAuthenticated,
        }}
      >
        <div id="app-root">
          <div className="h-screen">{routes}</div>
          {/* <div className="bg-gray-900 px-7 h-screen">{routes}</div> */}
          <ToastNotification />
        </div>
      </AuthContext.Provider>
    </Provider>
  );
}

export default App;
