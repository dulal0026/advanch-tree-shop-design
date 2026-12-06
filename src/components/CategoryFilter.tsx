interface CategoryFilterProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

const categories = [
  "All Products",
  "Fruit Trees",
  "Indoor Plants",
  "Flowering Plants",
];

export default function CategoryFilter({
  selectedCategory,
  onSelectCategory,
}: CategoryFilterProps) {
  return (
    <div className="flex gap-3 overflow-x-auto pb-3 md:flex-wrap">

      {categories.map((category) => (
        <button
          key={category}
          type="button"
          aria-pressed={selectedCategory === category}
          onClick={() => onSelectCategory(category)}
          className="shrink-0 whitespace-nowrap rounded-full border border-gray-200 bg-white px-5 py-2 text-sm font-medium text-gray-700 hover:bg-green-50 aria-pressed:border-green-700 aria-pressed:bg-green-700 aria-pressed:text-white"
        >
          {category}
        </button>
      ))}

    </div>
  );
}