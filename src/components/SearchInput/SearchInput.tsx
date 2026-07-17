import "./SearchInput.css";

import { Input } from "../Input";

import type { SearchInputProps } from "./SearchInput.types";

export const SearchInput = ({
  value,
  placeholder = "Search...",
  onChange,
  onClear,
}: SearchInputProps) => {
  return (
    <div className="search-input">
      <span className="search-icon">🔍</span>

      <Input
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />

      {value && (
        <button className="clear-button" onClick={onClear} type="button">
          ✖
        </button>
      )}
    </div>
  );
};
