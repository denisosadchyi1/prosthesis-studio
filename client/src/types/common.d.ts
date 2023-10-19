declare interface IInput {
  register?: (
    Ref: string,
    // eslint-disable-next-line
    RegisterOptions?: any
  ) => {
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onBlur: (e: React.FocusEvent<HTMLInputElement>) => void;
    name: string;
    // eslint-disable-next-line
    ref: React.Ref<any>;
  };
  // eslint-disable-next-line
  errors?: DeepMap<any, FieldError>;
}

declare interface QuestionnaireQuestion {
  id?: string;
  text?: string;
  questionType?: number;
  isOpen?: boolean;
  options?: IOptions[];
}
declare interface IOptions {
  option: string;
  actionType?: number;
}
declare interface UserObj {
  firstName: string;
  lastName: string;
  password?: string;
  email: string;
}

declare interface NewUserObj {
  firstName: string;
  lastName: string;
  email: string;
  token: string;
  userId: string;
}
