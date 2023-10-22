import { ChangeEvent, FC } from "react";

interface AuthInputProps extends IInput {
  name: string;
  label?: string;
  type: string;
  defaultValue?: number | string;
  required?: boolean;
  id?: string;
  disabled?: boolean;
  placeholder?: string;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
}
export const AuthInput: FC<AuthInputProps> = ({
  name,
  type,
  required,
  defaultValue,
  disabled,
  errors,
  id,
  placeholder,
  onChange,
  register,
  label,
}) => {
  return (
    <div>
      {label && (
        <label
          htmlFor={id}
          className="block text-sm font-medium leading-6 text-white text-left"
        >
          {label}
        </label>
      )}
      <div className="mt-1">
        <input
          id={id}
          type={type}
          disabled={disabled}
          name={name}
          defaultValue={defaultValue}
          autoComplete={name}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className="block px-2 w-full rounded-md border bg-white/5 py-1.5 text-slate-400 shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6"
          {...register(name)}
        />
      </div>
      {errors?.[name]?.message && (
        <p className="mt-1 text-sm text-red-600" id="email-error">
          {errors[name].message}
        </p>
      )}
    </div>
  );
};

export default AuthInput;
