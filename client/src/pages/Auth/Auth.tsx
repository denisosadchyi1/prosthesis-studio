import React, { useState, useEffect, useContext } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "react-toastify";

import Input from "components/Input";
import { SignInBtn } from "components/SignInBtn";
import { Layout, SpinnerLoader } from "components/UI";

import { useHttp } from "hooks/http.hook";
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
import { LoaderWrapper } from "pages/Profile/styled";
import { auth } from "api/auth.api";

export const Auth = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onChange",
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
  const { loading, error } = useHttp();
  const [isLogin] = useState(false);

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
    <Layout>
      {loading ? (
        <LoaderWrapper>
          <SpinnerLoader />
        </LoaderWrapper>
      ) : (
        <AuthWrapper>
          <Title>Sign Up</Title>
          <Form onSubmit={handleSubmit(registerHandler)}>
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
              {!isLogin && (
                <>
                  <Input
                    label="Enter your first name"
                    id="firstName"
                    name="firstName"
                    type="text"
                    labelForInput="First name"
                    $padding="small"
                    register={register}
                    errors={errors}
                  />
                  <Input
                    label="Enter your last name"
                    id="lastName"
                    name="lastName"
                    type="text"
                    labelForInput="Last name"
                    $padding="small"
                    register={register}
                    errors={errors}
                  />
                </>
              )}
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
                <a href="/login">Already have account?</a>
              </HaveAccountWrapper>
            </InputWrapper>
            <ButtonWrapper>
              {!isLogin && (
                <SignInBtn
                  minWidth="300px"
                  text="Sign Up"
                  type="submit"
                  disabled={loading}
                  $bgColor={colors.orange}
                  $color={colors.white}
                />
              )}
            </ButtonWrapper>
          </Form>
        </AuthWrapper>
      )}
    </Layout>
  );
};
