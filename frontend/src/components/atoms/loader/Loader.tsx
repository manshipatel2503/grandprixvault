interface LoaderProps {
  size?: 'sm' | 'md' | 'lg';
  color?: string;
}

/**
 * A simple animated spinner component with customizable size and color.
 * Useful for indicating loading states in the UI.
 */
export const Loader = ({ size = 'md', color = 'text-primary' }: LoaderProps) => {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
  };

  return (
    <div
      className={`${sizeClasses[size]} ${color} animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]`}
      role="status"
    >
      <span className="sr-only">Loading...</span>
    </div>
  );
};
