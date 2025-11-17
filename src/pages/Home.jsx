import React, { useEffect, useState } from "react";
import CompanyCard from "../components/CompanyCard";
import Filters from "../components/Filters";
import Pagination from "../components/Pagination";

const Home = () => {
  const [companies, setCompanies] = useState([]);
  const [filtered, setFiltered] = useState([]);

  // Filters component
  const [search, setSearch] = useState("");
  const [industry, setIndustry] = useState("");
  const [location, setLocation] = useState("");
  const [sort, setSort] = useState("");

  // Pagination component
  const [page, setPage] = useState(1);
  const perPage = 9;

  useEffect(() => {
    fetch("/companies.json")
      .then((res) => res.json())
      .then((data) => setCompanies(data));
  }, []);

  useEffect(() => {
    let data = [...companies];

    if (search.trim()) {
      data = data.filter((c) =>
        c.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (industry) data = data.filter((c) => c.industry === industry);
    if (location) data = data.filter((c) => c.location === location);

    if (sort === "az") data.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "za") data.sort((a, b) => b.name.localeCompare(a.name));

    setFiltered(data);
    setPage(1); 
  }, [search, industry, location, sort, companies]);

  const totalPages = Math.ceil(filtered.length / perPage);
  const start = (page - 1) * perPage;
  const visible = filtered.slice(start, start + perPage);

  // Resetting all filters
  const resetFilters = () => {
    setSearch("");
    setIndustry("");
    setLocation("");
    setSort("");
  };

  return (
    <div className="max-w-6xl mx-auto p-2">
      <h1 className="text-2xl font-bold mb-6">List Of Companies</h1>

      <Filters
        search={search}
        setSearch={setSearch}
        industry={industry}
        setIndustry={setIndustry}
        location={location}
        setLocation={setLocation}
        sort={sort}
        setSort={setSort}
        companies={companies}
        resetFilters={resetFilters} 
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.length > 0 ? (
          visible.map((c) => <CompanyCard key={c.id} c={c} />)
        ) : (
          <div className="col-span-full text-center text-black-500 py-10">
            No Data Found
          </div>
        )}
      </div>

      {filtered.length > 0 && (
        <Pagination page={page} totalPages={totalPages} setPage={setPage} />
      )}
    </div>
  );
};

export default Home;
