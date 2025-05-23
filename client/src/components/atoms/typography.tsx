type TypographyVariant = 'heading' | 'subheading' | 'body';

interface TypographyProps {
  variant?: TypographyVariant;
  className?: string;
  children: React.ReactNode;
}

export const Typography = ({ variant = 'body', className = '', children }: TypographyProps) => {
  const variantClasses = {
    heading: 'text-2xl font-bold',
    subheading: 'text-xl font-semibold',
    body: 'text-base font-normal',
  };

  return <p className={`${variantClasses[variant]} ${className}`}>{children}</p>;
};
