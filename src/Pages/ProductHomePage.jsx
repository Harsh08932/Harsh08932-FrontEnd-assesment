import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import { useSearchParams } from "react-router-dom";
import Filter from "../components/Filter";
import { getCategories } from "../api/productApi";
import Pagination from "../components/Pagination";
import { useData } from "../CustomHooks/useData";

const ProductHomePage = () => {
  const [categories, setCategories] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = {
    category: searchParams.get("category")
      ? searchParams.get("category").split(",")
      : [],
    minPrice: searchParams.get("min") || "",
    maxPrice: searchParams.get("max") || "",
    brands: searchParams.get("brands")
      ? searchParams.get("brands").split(",")
      : [],
  };

  const page = Number(searchParams.get("page")) || 1;

  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch(() => setCategories([]));
  }, []);

  const {
    products,
    loading,
    error,
    availableBrands,
    totalPages,
    filteredProductID,
  } = useData(filters, page);

  // Call the Filter whenever category/price/brand changes.
  // Deliberately builds a FRESH URLSearchParams (not a clone) and
  // never sets "page" -- so pagination always resets to page 1
  // whenever a filter changes.

  const handleFilterChange = (newFilter) => {
    const params = new URLSearchParams();

    if (newFilter.category.length)
      params.set("category", newFilter.category.join(","));
    if (newFilter.minPrice) params.set("min", newFilter.minPrice);
    if (newFilter.maxPrice) params.set("max", newFilter.maxPrice);

    if (newFilter.brands.length)
      params.set("brands", newFilter.brands.join(","));

    setSearchParams(params);
  };

  const handlePageChange = (newPage) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", newPage);
    setSearchParams(params);
  };

  return (
    <div className="flex gap-5 p-5 item-start">
      <Filter
        categories={categories}
        availableBrands={availableBrands}
        onFilterChange={handleFilterChange}
        initialCategory={filters.category}
        initialMinPrice={filters.minPrice}
        initialMaxPrice={filters.maxPrice}
        initialBrands={filters.brands}
      />

      <main className="flex1">
        {loading && <p>Loading...</p>}
        {error && <p className="text-red-600">Error: {error}</p>}

        {!loading && !error && (
          <>
            <div className="pt-12 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-w-7xl mx-auto gap-6 ">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} productIds={filteredProductID} />
              ))}
            </div>
            <Pagination
              page={page}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </main>
    </div>
  );
};
export default ProductHomePage;
