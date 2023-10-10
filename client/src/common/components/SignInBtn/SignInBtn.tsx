import React, { FC } from "react";
import { SignInBtnContainer, SignInBtnWrapper } from "./styles";
import { SignInBtnProps } from "./model";
import { Loader } from "common/components/UI";

export const SignInBtn: FC<SignInBtnProps> = ({
  onClick,
  text,
  loading = false,
  disabled = false,
  minWidth,
  isLogin,
  type,
  $bgColor,
  $color,
}) => {
  const handleClick = () => !loading && onClick && onClick();

  return (
    <SignInBtnWrapper
      minWidth={minWidth}
      $bgColor={$bgColor}
      $color={$color}
      disabled={disabled || loading}
      $disabled={disabled}
      onClick={handleClick}
      type={type}
      $isLogin={isLogin}
    >
      <SignInBtnContainer
        $bgColor={$bgColor}
        $color={$color}
        minWidth={minWidth}
        $disabled={disabled || loading}
      >
        {loading ? <Loader /> : text}
      </SignInBtnContainer>
    </SignInBtnWrapper>
  );
};
