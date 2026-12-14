import { cn } from "../../../utils/cn";

type variant = 'primary' | 'secondary' | 'success' | 'warning' | 'error';
type size = 'small' | 'medium' | 'large';

const variantClasses: Record<variant, string> = {
  primary: 'bg-indigo-50 text-indigo-700 border border-indigo-200',
  secondary: 'bg-gray-50 text-gray-600 border border-gray-200',
  success: 'bg-green-50 text-green-700 border border-green-200',
  warning: 'bg-amber-50 text-amber-700 border border-amber-200',
  error: 'bg-red-50 text-red-700 border border-red-200'
};

const sizeClasses: Record<size, string> = {
  small: 'text-xs',
  medium: 'text-sm',
  large: 'text-base'
};

export function Badge({ children , variant , size}: { children: React.ReactNode; variant: variant; size: size }) {


  return (
    <span className={cn(
      variantClasses[variant],
      sizeClasses[size]
    )}>

      {children}
    </span>
  );
}