import React, { useMemo } from "react";

const Filters = ({
  search,
  setSearch,
  industry,
  setIndustry,
  location,
  setLocation,
  sort,
  setSort,
  companies,
  resetFilters, 
}) => {
  const availableIndustries = useMemo(() => {
    let filtered = location ? companies.filter((c) => c.location === location) : companies;
    const industries = Array.from(new Set(filtered.map((c) => c.industry)));
    return ["All Industries", ...industries];
  }, [companies, location]);

  const availableLocations = useMemo(() => {
    let filtered = industry && industry !== "All Industries"
      ? companies.filter((c) => c.industry === industry)
      : companies;
    const locations = Array.from(new Set(filtered.map((c) => c.location)));
    return ["All Locations", ...locations];
  }, [companies, industry]);

  return (
<div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 bg-white rounded-md shadow-sm mb-6 border border-grey-200">

      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border rounded px-3 py-2 w-full md:w-1/3"
      />

      <select
        value={industry || "All Industries"}
        onChange={(e) => setIndustry(e.target.value === "All Industries" ? "" : e.target.value)}
        className="border px-3 py-2 rounded"
      >
        {availableIndustries.map((ind) => (
          <option key={ind} value={ind}>
            {ind}
          </option>
        ))}
      </select>

      <select
        value={location || "All Locations"}
        onChange={(e) => setLocation(e.target.value === "All Locations" ? "" : e.target.value)}
        className="border px-3 py-2 rounded"
      >
        {availableLocations.map((loc) => (
          <option key={loc} value={loc}>
            {loc}
          </option>
        ))}
      </select>

      <select value={sort} onChange={(e) => setSort(e.target.value)} className="border px-3 py-2 rounded">
        <option value="">Sort</option>
        <option value="az">Name A → Z</option>
        <option value="za">Name Z → A</option>
      </select>

      <button
        onClick={resetFilters}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-red-600"
      >
        Reset
      </button>
    </div>
  );
};

export default Filters;
