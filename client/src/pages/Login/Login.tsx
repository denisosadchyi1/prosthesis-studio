import React, { useEffect, useContext } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "react-toastify";

import Input from "components/Input";
import { SignInBtn } from "components/SignInBtn";
import { Layout } from "components/UI";

import { useHttp } from "hooks/http.hook";
import { userLogin } from "api/auth.api";
import { useMessage } from "hooks/message.hook";
import { AuthContext } from "context/AuthContext";
import { schemaLogin } from "./validation";

import colors from "static/colors";
import {
  AuthWrapper,
  Form,
  InputWrapper,
  ButtonWrapper,
  Title,
  HaveAccountWrapper,
} from "./styled";

export const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    resolver: yupResolver(schemaLogin),
  });

  const message = useMessage();
  const { login } = useContext(AuthContext);
  const { clearError } = useHttp();
  const { loading, error } = useHttp();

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
    <Layout>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <AuthWrapper>
          <Title>Login</Title>
          <Form onSubmit={handleSubmit(loginHandler)}>
            <InputWrapper>
              <Input
                label="Enter your email"
                id="email"
                name="email"
                type="text"
                labelForInput="email"
                $padding="small"
                register={register}
                errors={errors}
              />
              <Input
                label="Enter you password"
                id="password"
                $padding="small"
                name="password"
                type="password"
                labelForInput="Password"
                register={register}
                errors={errors}
              />
              <HaveAccountWrapper>
                <a href="/auth">Sign Up</a>
              </HaveAccountWrapper>
            </InputWrapper>
            <ButtonWrapper>
              <SignInBtn
                minWidth="300px"
                type="submit"
                text="Sign In"
                disabled={loading}
                $bgColor={colors.orange}
                $color={colors.white}
              />
            </ButtonWrapper>
          </Form>
        </AuthWrapper>
      )}
    </Layout>
  );
};
