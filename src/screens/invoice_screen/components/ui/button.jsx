import React from "react";

const Button = React.forwardRef(({ className, variant, size, ...props }, ref) => {
  const getVariantClasses = () => {
    switch (variant) {
      case "destructive":
        return "bg-red-500 text-white hover:bg-red-600";
      case "outline":
        return "border border-input bg-transparent hover:bg-accent hover:text-accent-foreground";
      default:
        return "bg-blue-500 text-white hover:bg-blue-600";
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case "sm":
        return "h-9 px-3";
      case "lg":
        return "h-11 px-8";
      case "icon":
        return "h-10 w-10";
      default:
        return "h-10 px-4 py-2";
    }
  };

  return (
    <button
      className={`inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 ${getVariantClasses()} ${getSizeClasses()} ${className}`}
      ref={ref}
      {...props}
    />
  );
});

Button.displayName = "Button";

export { Button };