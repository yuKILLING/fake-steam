import React from "react";

const Input = ({
  type = "text",
  placeholder = "",
  value,
  onChange,
  className = "",
  ...props
}) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={`px-3 py-3 w-full outline-none bg-[#393C44] text-sm ${className}`}
      {...props}
    />
  );
};

export default Input;
