import React, { useState } from "react";
import { Check } from "lucide-react";

const Checkbox = ({ checked, onChange }) => {
  return (
    <div
      className={`w-5 h-5 flex items-center justify-center rounded bg-[#2b2d35] cursor-pointer transition-colors ${
        checked ? "bg-[#2b2d35]" : "bg-[#2b2d35]"
      }`}
      onClick={() => onChange(!checked)}
    >
      {checked && <Check className="text-white w-4 h-4" />}
    </div>
  );
};

export default Checkbox;
