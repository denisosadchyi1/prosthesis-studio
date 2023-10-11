import { paths } from "common/routes/routes";
import { FC } from "react";
import { useLocation, Navigate } from "react-router-dom";

interface RequireAuthProps {
  children: React.ReactElement;
  isAuth: boolean;
}
const RequireAuth: FC<RequireAuthProps> = ({ children, isAuth }) => {
  const location = useLocation();
  const { loginPath } = paths;

  // console.log(isAuth, "isAuth");

  if (!isAuth) {
    return <Navigate to={`/${loginPath}`} state={{ from: location }} />;
  }

  return children;
};

export { RequireAuth };
