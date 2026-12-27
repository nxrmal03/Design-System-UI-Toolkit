import type { ReactNode } from 'react';
export type ModalProps = {
    open: boolean;
    title: string;
    children: ReactNode;
    onClose: () => void;
    className?: string;
};
export declare function Modal({ open, ...props }: ModalProps): import("react").ReactPortal | null;
