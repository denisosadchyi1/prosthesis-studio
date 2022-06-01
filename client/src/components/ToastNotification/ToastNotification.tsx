import React from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./styles.scss";

export const ToastNotification = () => {
  return (
    <ToastContainer className="toast-notification-container" autoClose={3000} />
  );
};
