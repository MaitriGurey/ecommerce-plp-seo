interface PriceFilterProps {
  minPrice: number;
  maxPrice: number;
}

export function PriceFilter({ minPrice, maxPrice }: PriceFilterProps) {
  return (
    <form
      method="GET"
      className="mb-8 text-center flex justify-center gap-4 flex-wrap">
      <label className="flex items-center gap-2">
        Min Price:
        <input
          name="minPrice"
          type="number"
          defaultValue={minPrice || ""}
          min="0"
          className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </label>
      <label className="flex items-center gap-2">
        Max Price:
        <input
          name="maxPrice"
          type="number"
          defaultValue={maxPrice === Infinity ? "" : maxPrice}
          min="0"
          className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </label>
      <button
        type="submit"
        className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors">
        Filter
      </button>
    </form>
  );
}
