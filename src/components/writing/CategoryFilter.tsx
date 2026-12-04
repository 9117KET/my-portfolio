interface CategoryFilterProps {
  categories: string[];
  /** The chosen category, or null for all posts. */
  selected: string | null;
  onSelect: (category: string | null) => void;
}

const base =
  "min-h-11 rounded-control border px-4 py-2 text-[16px] leading-tight transition-colors";
const on = "border-ink bg-ink text-ground";
const off = "border-control-border bg-surface text-ink hover:border-ink";

/**
 * Toggle buttons that narrow the Writing list to one category. The
 * categories come from the data; "All" clears the choice. aria-pressed tells
 * assistive tech which one is on.
 */
export default function CategoryFilter({
  categories,
  selected,
  onSelect,
}: CategoryFilterProps) {
  return (
    <div role="group" aria-labelledby="category-filter-label">
      <p id="category-filter-label" className="text-[15px] text-muted">
        Category
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        <button
          type="button"
          aria-pressed={selected === null}
          className={`${base} ${selected === null ? on : off}`}
          onClick={() => onSelect(null)}
        >
          All
        </button>
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={selected === category}
            className={`${base} ${selected === category ? on : off}`}
            onClick={() => onSelect(category)}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}
