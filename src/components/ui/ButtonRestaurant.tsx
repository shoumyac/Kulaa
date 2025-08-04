import React from 'react';
import { cn } from '@/lib/utils.ts';
import { cva, VariantProps } from 'class-variance-authority';

const buttonVariants = cva(
  'inline-flex min-w-[6.625rem] justify-center items-center flex-row gap-1 rounded-lg border min-h-7 px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 cursor-pointer',
  {
    variants: {
      variant: {
        default:
          'border-transparent bg-purpleKulaa text-white hover:bg-purpleKulaa/80 font-medium text-xs',
        plain:
          'border-transparent bg-transparent text-purpleKulaa hover:bg-black/10 font-medium text-xs',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface ButtonProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof buttonVariants> {}

function Button({ className, variant, ...props }: ButtonProps) {
  return (
    <div className={cn(buttonVariants({ variant }), className)} {...props} />
  );
}
export default Button;
