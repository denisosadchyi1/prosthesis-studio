import { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "common/context/AuthContext";
import { headerNavLinks, paths } from "common/routes/routes";
import { ReactComponent as Logo } from "../../../assets/icons/blu-ray-3d.svg";

export const Header = () => {
  const { logout, isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();

  const logoutHandler = (event) => {
    event.preventDefault();
    logout();
  };


  return (
    <header className="flex items-center pb-5 pt-3 bg-gray-900 justify-between">
      <div>
        <NavLink
          to={paths.homePath}
          className="text-sky-500 text-lg font-semibold"
        >
          <Logo className="h-16 w-16" />
        </NavLink>
      </div>

      <nav>
        <ul className="flex items-center gap-x-8">
          {headerNavLinks.map(({ path, label }, index) => (
            <li key={index}>
              <NavLink
                to={path}
                className="hover:text-sky-500 text-gray-300 dark:hover:text-sky-400 text-sm font-semibold"
              >
                {label}
              </NavLink>
            </li>
          ))}
          <li>
            <button
              onClick={logoutHandler}
              className="hover:text-sky-500 text-gray-300 dark:hover:text-sky-400 text-sm font-semibold"
            >
              Logout
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
};
