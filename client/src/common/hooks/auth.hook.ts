import { paths } from "common/routes/routes";
import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";

const storageName = "userData";

interface IUserData {
  token: string | null;
  userId: string | null;
}

export const useAuth = () => {
  const navigate = useNavigate();

  const userDataTest = JSON.parse(localStorage.getItem("userData"));
  const isAuth = JSON.parse(localStorage.getItem("userData"));
  const [userData, setUserData] = useState<IUserData>({
    token: isAuth && userDataTest.token ? userDataTest.token : null,
    userId: isAuth && userDataTest.userId ? userDataTest.userId : null,
  });

  const login = useCallback((token?: string, userId?: string) => {
    setUserData({
      token,
      userId,
    });

    localStorage.setItem(
      storageName,
      JSON.stringify({
        userId,
        token,
      })
    );
    navigate(paths.homePath);
  }, []); // eslint-disable-line

  const logout = useCallback(() => {
    setUserData({
      token: null,
      userId: null,
    });
    localStorage.removeItem(storageName);
    navigate(`/${paths.loginPath}`);
  }, []);

  return { login, logout, ...userData };
};
