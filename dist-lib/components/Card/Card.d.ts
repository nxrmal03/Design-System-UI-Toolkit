import type { ReactNode } from 'react';
export type CardProps = {
    title: string;
    description?: string;
    children: ReactNode;
};
export declare function Card({ title, description, children }: CardProps): import("react").JSX.Element;
