type ButtonProps = {
  text?: string;
  children?: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "option" | "redirect" | "finish" | "gray" | "image-select";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  isSelected?: boolean;
};

export default function Button({ 
  text, 
  children, 
  onClick, 
  variant = "primary", 
  size = "md",
  disabled = false,
  type = "button",
  isSelected = false
}: ButtonProps) {
  const baseStyles = "flex items-center justify-center cursor-pointer transition-all duration-300";
  const variantStyles = {
    primary: "border-cyan-600 bg-amber-300 border-6 rounded-3xl text-black hover:bg-amber-400 hover:border-cyan-500 hover:scale-105 active:scale-95",
    option: `rounded-lg font-semibold transition-all border-2 ${
      isSelected 
        ? "bg-blue-600 text-white shadow-lg scale-105 border-blue-600" 
        : "bg-white text-gray-800 hover:bg-gray-100 border-gray-300 hover:border-gray-400"
    }`,
    redirect: "text-black/80 hover:text-black flex items-center gap-2 bg-transparent border-none",
    finish: "bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700",
    gray: "bg-gray-300 text-gray-800 rounded-lg font-semibold hover:bg-gray-400",
    "image-select": `relative aspect-[2/3] rounded-lg overflow-hidden border-4 transition-all ${
      isSelected 
        ? "border-blue-600 shadow-lg scale-105" 
        : "border-gray-300 hover:border-gray-400"
    }`
  };

  const getSizeStyles = () => {
    if (variant === "image-select") return ""; // Image select buttons don't use padding
    if (size === "sm") return "px-6 py-3 text-sm";
    if (size === "md") return "px-10 py-4 text-lg";
    if (size === "lg") {
      return variant === "primary" ? "px-12 py-6 text-2xl w-40 h-18" : "px-12 py-6 text-xl";
    }
    return "px-6 py-3 text-base";
  };

  const disabledStyles = disabled 
    ? "bg-gray-200 text-gray-400 cursor-not-allowed opacity-60" 
    : "";

  const className = `${baseStyles} ${variantStyles[variant]} ${getSizeStyles()} ${disabledStyles}`.trim();

  return (
    <button
      type={type}
      className={className}
      onClick={onClick}
      disabled={disabled}
    >
      {variant === "image-select" ? (
        <>
          <div className="w-full h-full bg-linear-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white font-bold text-lg">
            {children || text}
          </div>
          {isSelected && (
            <div className="absolute top-2 right-2 bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
              ✓
            </div>
          )}
        </>
      ) : (
        children || text
      )}
    </button>
  );
}
