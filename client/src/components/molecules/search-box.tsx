import { Search, X } from 'lucide-react';
import { Input } from '../atoms/input';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export const SearchBox = ({
  value,
  onChange,
  placeholder = 'Search...',
  className = '',
}: SearchBarProps) => {
  const handleClear = () => {
    onChange('');
  };
  return (
    <div className={`relative ${className}`}>
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Search className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
      </div>
      <Input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="block w-full pl-10 pr-10 py-2 border border-input rounded-lg leading-5 bg-card placeholder-muted-foreground focus:outline-none focus:placeholder-muted-foreground/50 focus:ring-2 focus:ring-f1-primary focus:border-f1-primary transition-colors duration-200"
        placeholder={placeholder}
        aria-label={placeholder}
      />
      {value && (
        <button
          onClick={handleClear}
          className="absolute inset-y-0 right-0 pr-3 flex items-center"
          aria-label="Clear search"
        >
          <X className="h-5 w-5 text-muted-foreground hover:text-foreground transition-colors duration-200" />
        </button>
      )}
    </div>
  );
};
