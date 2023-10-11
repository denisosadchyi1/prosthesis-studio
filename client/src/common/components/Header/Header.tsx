import { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import { AuthContext } from "common/context/AuthContext";

import { headerNavLinks, paths } from "common/routes/routes";

export const Header = () => {
  const { logout, isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();

  const logoutHandler = (event) => {
    event.preventDefault();
    logout();
    navigate(paths.loginPath);
  };

  console.log(isAuthenticated, "isAuthenticated");

  return (
    <header className="flex items-center px-4 sm:px-6 md:px-8 py-5 bg-gray-900 justify-between">
      <div>
        <NavLink
          to={paths.homePath}
          className="text-sky-500 text-lg font-semibold"
        >
          LOGO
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
