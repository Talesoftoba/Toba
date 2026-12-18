import * as React from "react";
import { cn } from "@/lib/utils";

const fieldBase =
  "contact-field w-full border-0 border-b border-white/40 bg-transparent px-1 py-4 text-base font-medium text-white placeholder:text-[#b9c8bf] transition-[border-color,box-shadow] duration-300 focus:border-brand-lime focus:shadow-[0_1px_0_0_#d9f477] focus:outline-none";

const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => (
    <input type={type} ref={ref} className={cn(fieldBase, className)} {...props} />
  )
);
Input.displayName = "Input";

const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea ref={ref} className={cn(fieldBase, "min-h-[110px] resize-none", className)} {...props} />
  )
);
Textarea.displayName = "Textarea";

export { Input, Textarea };
