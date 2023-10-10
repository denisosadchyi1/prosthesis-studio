import React, { useEffect, useContext } from "react";
import { useForm } from "react-hook-form";
import { NavLink } from "react-router-dom";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "react-toastify";

import { useHttp } from "common/hooks/http.hook";
import { useMessage } from "common/hooks/message.hook";
import { AuthContext } from "common/context/AuthContext";
import { schemaLogin } from "./validation";

import { auth } from "pages/Login/api/auth.api";
import AuthInput from "common/components/Input/AuthInput";
import { AuthButton } from "common/components/SignInBtn/AuthButton";

export const RegisterPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onSubmit",
    resolver: yupResolver(schemaLogin),
    defaultValues: {
      email: "",
      firstName: "",
      lastName: "",
      password: "",
    },
  });

  const message = useMessage();
  const { login } = useContext(AuthContext);
  const { clearError } = useHttp();
  const { error } = useHttp();

  useEffect(() => {
    message(error);
    clearError();
  }, [error, message, clearError]);

  const registerHandler = ({
    firstName,
    lastName,
    email = null,
    password,
  }: UserObj) => {
    console.log(firstName, lastName, email, password, "firstName", "lastName");
    auth({ firstName, lastName, email, password })
      .then(({ data }) => {
        console.log(data, "data");
        message(data.message);
        login(data.token, data.userId);
        toast.success("You are welcome! Enjoy the application :)");
      })
      .catch((error) => {
        console.log(error);
        toast.error("User with this email exist now");
      });
  };

  return (
    <div className="flex min-h-full h-screen flex-1 flex-col justify-center px-6 py-12 lg:px-8 bg-gray-900">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <h2 className="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-white">
          Sign Up
        </h2>
      </div>

      <div className="mt-5 sm:mx-auto sm:w-full sm:max-w-sm">
        <form
          onSubmit={handleSubmit(registerHandler)}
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
            label="Enter your first name"
            id="firstName"
            name="firstName"
            type="text"
            errors={errors}
            register={register}
          />
          <AuthInput
            label="Enter your last name"
            id="lastName"
            name="lastName"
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
          <AuthInput
            label="Confirm password"
            id="confirmPassword"
            name="confirmPassword"
            type="confirmPassword"
            errors={errors}
            register={register}
          />
          <AuthButton label="Sign Up" type="submit" />
        </form>

        <p className="mt-5 text-center text-sm text-gray-400">
          Already have account?{" "}
          <NavLink
            to="/login"
            className="font-semibold leading-6 text-indigo-400 hover:text-indigo-300"
          >
            Sign in
          </NavLink>
        </p>
      </div>
    </div>
  );
};
