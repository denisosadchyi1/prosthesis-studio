import { useEffect, useContext } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "react-toastify";

import { useHttp } from "common/hooks/http.hook";
import { userLogin } from "./api";
import { useMessage } from "common/hooks/message.hook";
import { AuthContext } from "common/context/AuthContext";
import { schemaLogin } from "./validation";

import AuthInput from "common/components/Input/AuthInput";
import { AuthButton } from "common/components/SignInBtn/AuthButton";
import { NavLink } from "react-router-dom";
import { paths } from "common/routes/routes";

export const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onSubmit",
    resolver: yupResolver(schemaLogin),
  });

  const message = useMessage();
  const { login } = useContext(AuthContext);
  const { clearError } = useHttp();
  const { error } = useHttp();

  useEffect(() => {
    message(error);
    clearError();
  }, [error, message, clearError]);

  const loginHandler = ({
    firstName,
    lastName,
    email = null,
    password,
  }: UserObj) => {
    userLogin({ firstName, lastName, email, password })
      .then(({ data }) => {
        login(data.token, data.userId);
        toast.success("You are welcome! Enjoy the application :)");
      })
      .catch((error) => {
        toast.error("Your email or password is incorrect");
        console.log(error);
      });
  };

  return (
    <div className="flex min-h-full h-screen flex-1 flex-col justify-center px-6 py-12 lg:px-8 bg-gray-900">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <h2 className="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-white">
          Sign in to your account
        </h2>
      </div>

      <div className="mt-5 sm:mx-auto sm:w-full sm:max-w-sm">
        <form
          onSubmit={handleSubmit(loginHandler)}
          className="space-y-4"
          method="POST"
        >
          <AuthInput
            label="Enter your email"
            id="email"
            name="email"
            type="text"
            errors={errors}
            register={register}
          />
          <AuthInput
            label="Password"
            id="password"
            name="password"
            type="password"
            errors={errors}
            register={register}
          />
          <AuthButton label="Sign In" type="submit" />
        </form>

        <p className="mt-5 text-center text-sm text-gray-400">
          Not a member?{" "}
          <NavLink
            to={`/${paths.registerPath}`}
            className="font-semibold leading-6 text-indigo-400 hover:text-indigo-300"
          >
            Create account
          </NavLink>
        </p>
      </div>
    </div>
  );
};
