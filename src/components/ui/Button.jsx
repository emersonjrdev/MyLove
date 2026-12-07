import { forwardRef } from "react";

const variants = {
  primary:
    "bg-wine text-paper hover:bg-rose shadow-[0_10px_24px_-12px_rgb(var(--wine)/0.7)] hover:-translate-y-0.5",
  ghost: "border border-wine/25 text-wine hover:border-wine/50 hover:bg-wine/5",
  soft: "bg-wine/[0.07] text-wine hover:bg-wine/[0.12]",
  icon: "text-wine hover:bg-wine/[0.08] !px-0 w-11",
};

const Button = forwardRef(function Button(
  { children, variant = "primary", className = "", type = "button", ...props },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      className={`inline-flex min-h-[44px] select-none items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition duration-300 ease-suave active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
});

export default Button;
