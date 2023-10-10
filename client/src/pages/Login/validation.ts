import * as yup from "yup";

export const schemaLogin = yup.object().shape({
  email: yup.string().email("Email invalid").required("Email is required"),
  password: yup
    .string()
    .min(6, "The password must be longer than 6 characters")
    .required("Password is required"),
});
