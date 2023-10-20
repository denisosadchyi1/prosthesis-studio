import * as yup from "yup";

export const schemaUpdateUser = yup.object().shape({
  email: yup.string().email("Email invalid").required(),
  firstName: yup
    .string()
    .min(1, "The first name must be longer than 1 characters")
    .required(),
  lastName: yup
    .string()
    .min(1, "The last name must be longer than 1 characters")
    .required(),
});

export const schemaUpdatePassword = yup.object().shape({
  oldPassword: yup
    .string()
    .min(6, "The password must be longer than 6 characters")
    .required(),
  newPassword: yup
    .string()
    .min(6, "The password must be longer than 6 characters")
    .required(),
  confirmPassword: yup
    .string()
    .required("Confirm password is required")
    .oneOf([yup.ref("newPassword"), null], "Passwords must match"),
});
