export interface SignInBtnProps {
  onClick?: () => void;
  text: string;
  loading?: boolean;
  disabled?: boolean;
  minWidth?: string;
  $color?: string;
  $bgColor?: string;
  isLogin?: boolean;
  type?: string;
}
