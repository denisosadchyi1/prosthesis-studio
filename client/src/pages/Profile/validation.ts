import * as yup from "yup";

export const schemaLogin = yup.object().shape({
  email: yup.string().email('Email invalid').required(),
  firstName: yup.string().min(1, 'The first name must be longer than 1 characters').required(),
  lastName: yup.string().min(1, 'The last name must be longer than 1 characters').required(),
  // password: yup.string().min(6, 'The password must be longer than 6 characters').required(),
});