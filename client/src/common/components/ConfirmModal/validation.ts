import * as yup from "yup";

export const schemaConfirmModal = yup.object().shape({
  name: yup.string().required("Name is required"),
});
