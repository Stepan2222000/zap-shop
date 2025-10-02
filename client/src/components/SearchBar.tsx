import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

interface SearchBarProps {
  value?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
  onSearch?: (value: string) => void;
  variant?: "light" | "dark";
}

export default function SearchBar({
  value = "",
  placeholder = "Поиск по артикулу или названию",
  onChange,
  onSearch,
  variant = "light",
}: SearchBarProps) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      onSearch?.(value);
    }
  };

  return (
    <div className="relative w-full">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
      <Input
        type="search"
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className={`pl-10 h-11 ${
          variant === "dark" 
            ? "bg-white text-gray-900 border-gray-300 placeholder:text-gray-500" 
            : "bg-white border-gray-300"
        }`}
        data-testid="input-search"
      />
    </div>
  );
}