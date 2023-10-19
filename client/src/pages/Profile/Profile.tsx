import React, { useContext, useEffect, useState } from "react";
import { useHttp } from "common/hooks/http.hook";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";

import Input from "common/components/Input";
import { SpinnerLoader } from "common/components/UI";
import { SignInBtn } from "common/components/SignInBtn";

import { AuthContext } from "common/context/AuthContext";
import { useAuth } from "common/hooks/auth.hook";
import { schemaLogin } from "./validation";

import UserIcon from "assets/icons/userIcon2.svg";
import { ButtonWrapper } from "./styled";
import colors from "static/colors";
import {
  AuthWrapper,
  InputWrapper,
  Form,
  Title,
  UserIconImg,
  LoaderWrapper,
} from "./styled";
// import { updateUser, getUserById } from "./api";
import { toast } from "react-toastify";

export const Profile = () => {
  const { userId } = useContext(AuthContext);
  const { logout } = useAuth();
  const { loading } = useHttp();
  const [userData, setUserData] = useState<UserObj>();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm({
    mode: "onChange",
    resolver: yupResolver(schemaLogin),
    defaultValues: {
      email: userData?.email,
      firstName: userData?.firstName,
      lastName: userData?.lastName,
      password: userData?.password,
    },
  });

  const handleGetUserById = () => {
    // getUserById(userId)
    //   .then(({ data: { firstName, lastName, email, password } }) => {
    //     setUserData({ firstName, lastName, email, password });
    //   })
    //   .catch((error) => {
    //     console.log(error);
    //     logout();
    //   });
  };

  const handleUpdateUser = ({
    firstName,
    lastName,
    email = null,
    password,
  }: UserObj) => {
    const userObj: UserObj = { firstName, lastName, email, password };

    //   updateUser(userId, userObj)
    //     .then(() => {
    //       toast.success("User update successfully");
    //     })
    //     .catch(() => {
    //       console.log("ERROR");
    //     });
  };

  // useEffect(() => {
  //   handleGetUserById();
  // }, []); //eslint-disable-line

  useEffect(() => {
    if (userData) {
      Object.entries(userData).forEach(([key, value]) => {
        setValue(key as keyof UserObj, value);
      });
    }
  }, [userData]); //eslint-disable-line

  return (
    <>
      {userData ? (
        <AuthWrapper>
          <Title>User Profile</Title>
          <>
            <UserIconImg src={UserIcon} />
            <Form onSubmit={handleSubmit(handleUpdateUser)}>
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
                <Input
                  label="Enter your password"
                  id="password"
                  name="password"
                  type="password"
                  labelForInput="Password"
                  $padding="small"
                  register={register}
                  errors={errors}
                />
              </InputWrapper>
              <ButtonWrapper>
                <SignInBtn
                  minWidth="220px"
                  text="Update User"
                  disabled={loading}
                  type="submit"
                  $bgColor={colors.orange}
                  $color={colors.white}
                />
              </ButtonWrapper>
            </Form>
          </>
        </AuthWrapper>
      ) : (
        <LoaderWrapper>
          <SpinnerLoader />
        </LoaderWrapper>
      )}
    </>
  );
};
