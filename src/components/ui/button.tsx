import type { ButtonHTMLAttributes } from "react";
import { forwardRef } from "react";
type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary"|"secondary"|"ghost"|"danger"; size?: "sm"|"md"|"lg" };
export const Button = forwardRef<HTMLButtonElement,Props>(function Button({variant="primary",size="md",className="",...props},ref){
 return <button ref={ref} className={`ui-button ui-button--${variant} ui-button--${size} ${className}`.trim()} {...props}/>;
});
