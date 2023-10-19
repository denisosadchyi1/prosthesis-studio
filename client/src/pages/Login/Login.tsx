import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "react-toastify";

import { schemaLogin } from "./validation";

import AuthInput from "common/components/Input/AuthInput";
import { AuthButton } from "common/components/SignInBtn/AuthButton";
import { NavLink } from "react-router-dom";
import { paths } from "common/routes/routes";
import { SignInRequest, useSignInMutation } from "app/api/auth.api";
import { useAuth } from "common/hooks/auth.hook";

export const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onSubmit",
    resolver: yupResolver(schemaLogin),
  });

  const { login } = useAuth();
  const [signIn] = useSignInMutation();

  const loginHandler = async ({ email, password }: SignInRequest) => {
    try {
      const { token, userId } = await signIn({ email, password }).unwrap();

      console.log(userId, "signIn log");

      if (token && userId) login(token, userId);
      toast.success("You are welcome! Enjoy the application :)");
    } catch (err) {
      toast.error(err.data.message);
    }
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
