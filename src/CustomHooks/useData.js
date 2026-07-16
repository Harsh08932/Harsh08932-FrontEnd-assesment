import { useEffect, useState } from "react";
import { getProducts } from "../api/productApi";

const PAGE_SIZE = 12;

export function useData(
  { category = [], minPrice, maxPrice, brands = [] },
  page = 1,
) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    getProducts({ limit: 194 })
      .then((data) => setProducts(data.products))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const availableBrands = [
    ...new Set(products.map((product) => product.brand).filter(Boolean)),
  ];

  const filteredProducts = products.filter((p) => {
    const min = minPrice ? Number(minPrice) : -Infinity;
    const max = maxPrice ? Number(maxPrice) : Infinity;
    const priceOk = p.price >= min && p.price <= max;

    const categoryOk = category.length === 0 || category.includes(p.category);
    const brandOk = brands.length === 0 || brands.includes(p.brand);

    return priceOk && categoryOk && brandOk;
  });

    const filteredProductID = filteredProducts.map((prod) => prod.id);
  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / PAGE_SIZE),
  );

  

  const start = (page - 1) * PAGE_SIZE;
  const pageProduct = filteredProducts.slice(start, start + PAGE_SIZE);
  return {
    products: pageProduct,
    loading,
    error,
    availableBrands: availableBrands,
    totalPages: totalPages,
    filteredProductID
  };
}
