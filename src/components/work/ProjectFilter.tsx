"use client";

interface ProjectFilterProps {
  activeFilter: "all" | "personal" | "client";
  onFilterChange: (filter: "all" | "personal" | "client") => void;
}

const filters: { value: "all" | "personal" | "client"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "personal", label: "Personal" },
  { value: "client", label: "Client" },
];

export default function ProjectFilter({
  activeFilter,
  onFilterChange,
}: ProjectFilterProps) {
  return (
    <div className="flex gap-0">
      {filters.map((filter) => (
        <button
          key={filter.value}
          onClick={() => onFilterChange(filter.value)}
          className={`font-pixel text-[10px] px-5 py-2.5 pixel-border uppercase tracking-wider transition-colors duration-100
            ${
              activeFilter === filter.value
                ? "bg-black text-white"
                : "bg-white text-black hover:bg-black hover:text-white"
            }
          `}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}
