import type { ReactElement } from 'react';
export type TooltipProps = {
    content: string;
    children: ReactElement<{
        'aria-describedby'?: string;
    }>;
};
export declare function Tooltip({ content, children }: TooltipProps): import("react").JSX.Element;
