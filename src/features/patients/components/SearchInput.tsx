import { Search, X } from "lucide-react";
import { useRef } from "react";

interface SearchInputProps {
    value: string;
    onChange: (value: string) => void;
}

const SearchInput = ({ value, onChange }: SearchInputProps) => {
    const inputRef = useRef<HTMLInputElement>(null);

    return (
        <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <input
                ref={inputRef}
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Search by dentist name…"
                className="w-full rounded-2xl border border-border bg-background py-4 pl-12 pr-12 text-base text-foreground placeholder:text-muted-foreground shadow-search transition-all duration-200 focus:border-primary focus:shadow-search-focus focus:outline-none"
            />
            {value && (
                <button
                    onClick={() => {
                        onChange("");
                        inputRef.current?.focus();
                    }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                    <X className="h-4 w-4" />
                </button>
            )}
        </div>
    );
};

export default SearchInput;
