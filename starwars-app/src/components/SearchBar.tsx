import React from "react";

type Props = {
  value: string;
  onChange: (v: string) => void;
};

export default function SearchBar({ value, onChange }: Props) {
  return (
    <input
      type="text"
      placeholder="Search characters..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="border rounded-lg p-2 w-full md:w-1/3 mt-3"
    />
  );
}
