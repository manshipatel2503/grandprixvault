import { Search, X } from 'lucide-react';
import { Input } from '@/components/atoms';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

// SearchBox: input with search icon and clear button, supports controlled value and accessibility.
export const SearchBox = ({
  value,
  onChange,
  placeholder = 'Search...',
  className = '',
}: SearchBarProps) => {
  const handleClear = () => onChange('');

  return (
    <div className={`relative ${className}`} role="search">
      <div className="absolute inset-y-0 left-0 pl-3 top[-25px] flex items-center pointer-events-none">
        <Search className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
      </div>
      <Input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="block w-full pl-10 pr-10 py-2 focus:outline-none focus-visible:outline-none 
        focus:ring-2 focus:ring-primary focus:border-primary"
        placeholder={placeholder}
        aria-label={placeholder}
      />
      {value && (
        <button
          onClick={handleClear}
          className="absolute inset-y-0 right-0 pr-3 flex items-center"
          aria-label="Clear search"
        >
          <X
            className="h-5 w-5 text-muted-foreground hover:text-foreground transition-colors duration-200"
            aria-hidden="true"
          />
        </button>
      )}
    </div>
  );
};
