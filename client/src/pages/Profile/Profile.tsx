import React, { useCallback, useContext, useEffect, useState } from "react";
import { useHttp } from "common/hooks/http.hook";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";

// import Input from "common/components/Input";
// import { SpinnerLoader } from "common/components/UI";
// import { SignInBtn } from "common/components/SignInBtn";

import { AuthContext } from "common/context/AuthContext";
import { useAuth } from "common/hooks/auth.hook";
import { schemaLogin } from "./validation";

// import UserIcon from "assets/icons/userIcon2.svg";
// import { ButtonWrapper } from "./styled";
// import colors from "static/colors";
// import {
//   AuthWrapper,
//   InputWrapper,
//   Form,
//   Title,
//   UserIconImg,
//   LoaderWrapper,
// } from "./styled";
// import { updateUser, getUserById } from "./api";
// import { toast } from "react-toastify";
import AuthInput from "common/components/Input/AuthInput";

export const Profile = () => {
  const { userId } = useContext(AuthContext);
  // const { logout } = useAuth();
  // const { loading } = useHttp();
  const [userData, setUserData] = useState<UserObj>();
  // const { data } = useGetUserByIdQuery(userId);
  // const [updatedUserById] = useUpdatedUserByIdMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    mode: "onChange",
    resolver: yupResolver(schemaLogin),
    defaultValues: {
      // email: data?.email,
      // firstName: userData?.firstName,
      // lastName: data?.lastName,
    },
  });

  console.log(errors);

  // const fetchUserData = useCallback(() => {
  //   setUserData(data);
  //   reset(data);
  // }, [data, reset]);
  // const handleGetUserById = () => {
  //   // getUserById(userId)
  //   //   .then(({ data: { firstName, lastName, email, password } }) => {
  //   //     setUserData({ firstName, lastName, email, password });
  //   //   })
  //   //   .catch((error) => {
  //   //     console.log(error);
  //   //     logout();
  //   //   });
  // };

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

  // useEffect(() => {
  //   fetchUserData();
  // }, [fetchUserData]);

  return (
    <>
      <div className="divide-y divide-white/5">
        <div className="grid max-w-7xl grid-cols-1 gap-x-8 gap-y-10 px-4 py-16 sm:px-6 md:grid-cols-3 lg:px-8">
          <div>
            <h2 className="text-base font-semibold leading-7 text-white">
              Personal Information
            </h2>
            <p className="mt-1 text-sm leading-6 text-gray-400">
              Use a permanent address where you can receive mail.
            </p>
          </div>

          <form
            className="md:col-span-2"
            onSubmit={handleSubmit(handleUpdateUser)}
          >
            <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:max-w-xl sm:grid-cols-6">
              <div className="sm:col-span-3">
                <AuthInput
                  id="first-name"
                  type="text"
                  name="firstName"
                  register={register}
                  label={"First name"}
                  errors={errors}
                />
              </div>
              <div className="sm:col-span-3">
                <AuthInput
                  id="last-name"
                  type="text"
                  name="lastName"
                  register={register}
                  errors={errors}
                  label={"Last name"}
                />
              </div>
              <div className="col-span-full">
                <AuthInput
                  id="email"
                  name="email"
                  type="email"
                  errors={errors}
                  register={register}
                  label={"Email address"}
                />
              </div>
            </div>

            <div className="mt-8 flex">
              <button
                type="submit"
                disabled={
                  false
                  // !!errors.email || !!errors.firstName || !!errors.lastName
                }
                className="rounded-md bg-indigo-500 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
              >
                Save
              </button>
            </div>
          </form>
        </div>

        <div className="grid max-w-7xl grid-cols-1 gap-x-8 gap-y-10 px-4 py-16 sm:px-6 md:grid-cols-3 lg:px-8">
          <div>
            <h2 className="text-base font-semibold leading-7 text-white">
              Change password
            </h2>
            <p className="mt-1 text-sm leading-6 text-gray-400">
              Update your password associated with your account.
            </p>
          </div>

          <form className="md:col-span-2">
            <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:max-w-xl sm:grid-cols-6">
              <div className="col-span-full">
                <AuthInput
                  id="new-password"
                  name="new_password"
                  type="password"
                  register={register}
                  label={"New password"}
                />
              </div>
              <div className="col-span-full">
                <AuthInput
                  id="confirm-password"
                  name="confirm_password"
                  type="password"
                  register={register}
                  label={"Confirm password"}
                />
              </div>
            </div>

            <div className="mt-8 flex">
              <button
                type="submit"
                className="rounded-md bg-indigo-500 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
              >
                Save
              </button>
            </div>
          </form>
        </div>

        <div className="grid max-w-7xl grid-cols-1 gap-x-8 gap-y-10 px-4 py-16 sm:px-6 md:grid-cols-3 lg:px-8">
          <div>
            <h2 className="text-base font-semibold leading-7 text-white">
              Delete account
            </h2>
            <p className="mt-1 text-sm leading-6 text-gray-400">
              No longer want to use our service? You can delete your account
              here. This action is not reversible. All information related to
              this account will be deleted permanently.
            </p>
          </div>

          <form className="flex items-start md:col-span-2">
            <button
              type="submit"
              className="rounded-md bg-red-500 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-red-400"
            >
              Yes, delete my account
            </button>
          </form>
        </div>
      </div>
    </>
  );
};
