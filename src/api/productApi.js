import axios from "axios";

const BASE_URL = "https://dummyjson.com";

export const getProducts = ({ limit = 12, skip = 0 } = {}) => {
  return axios
    .get(`${BASE_URL}/products`, { params: { limit, skip } })
    .then((res) => {
      return res.data;
    });
};

export const getProductsByCategory = (
  category,
  { limit = 10, skip = 0 } = {},
) => {
  return axios
    .get(`${BASE_URL}/products/category/${category}`, {
      params: { limit, skip },
    })
    .then((res) => {
      return res.data;
    });
};

export const getCategories = () => {
  return axios.get(`${BASE_URL}/products/categories`).then((res) => {
    return res.data.map((c) => c.slug);
  });
};

export const getProductById = (id) => {
 return axios.get(`${BASE_URL}/products/${id}`).then((res) => res.data);
};
