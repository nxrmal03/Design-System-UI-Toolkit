import type { InputHTMLAttributes } from 'react';
export type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'aria-describedby'> & {
    label: string;
    hint?: string;
    error?: string;
};
export declare const TextField: import("react").ForwardRefExoticComponent<Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "aria-describedby"> & {
    label: string;
    hint?: string;
    error?: string;
} & import("react").RefAttributes<HTMLInputElement>>;
