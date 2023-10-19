import { useEffect, useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";

import { schemaLogin } from "./validation";

import { toast } from "react-toastify";
import AuthInput from "common/components/Input/AuthInput";
import { ModalEnum, useModal } from "common/hooks/useModal";
import {
  UpdateUser,
  useGetUserQuery,
  useUpdateUserMutation,
  useDeleteUserMutation,
} from "app/api/user.api";
import { useAuth } from "common/hooks/auth.hook";

export const Profile = () => {
  const { userId, token, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const { Modal } = useModal();
  const { data, refetch } = useGetUserQuery({ id: userId, token });
  const [updateUser] = useUpdateUserMutation();
  const [deleteUser] = useDeleteUserMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    mode: "onChange",
    resolver: yupResolver(schemaLogin),
    defaultValues: {
      email: data?.email,
      firstName: data?.firstName,
      lastName: data?.lastName,
    },
  });

  useEffect(() => {
    reset(data);
  }, [data, reset]);

  const handleUpdateUser = async ({
    firstName,
    lastName,
  }: Omit<UpdateUser, "email">) => {
    try {
      if (data.firstName !== firstName || data.lastName !== lastName) {
        const { message } = await updateUser({
          id: userId,
          token,
          newUser: { firstName, lastName },
        }).unwrap();

        refetch();
        toast.success(message);
      }
    } catch (err) {
      toast.error(err.data.message);
    }
  };

  const handleDeleteUser = async () => {
    try {
      const { message } = await deleteUser({
        id: userId,
        token,
      }).unwrap();

      logout();
      toast.success(message);
    } catch (err) {
      toast.error(err.data.message);
    }
  };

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

          <Modal
            type={ModalEnum.DELETE}
            open={open}
            onClose={() => setOpen(false)}
            acceptFn={handleDeleteUser}
            confirmText="
Are you sure you want to delete your account? All
of your data will be permanently removed from our
servers forever. This action cannot be undone."
          />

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
                  disabled={true}
                  label={"Email address"}
                />
              </div>
            </div>

            <div className="mt-8 flex">
              <button
                type="submit"
                disabled={
                  !!errors.email || !!errors.firstName || !!errors.lastName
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

          <div className="flex items-start md:col-span-2">
            <button
              onClick={() => setOpen(true)}
              className="rounded-md bg-red-500 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-red-400"
            >
              Yes, delete my account
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
