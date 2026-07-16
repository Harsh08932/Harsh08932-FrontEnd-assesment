import { useNavigate, useSearchParams } from "react-router-dom";
import capitalizeFirstLetter from "./../../utils/helper";
import RatingStar from "./RatingStar";

function ProductCard({ product, productIds }) {
  const navigate = useNavigate();
  const [searchParams,setSearchParams] = useSearchParams();
  
  const handleClick = () => {
    navigate(`/product/${product.id}`, {
      state: { productIds, filters: Object.fromEntries(searchParams) },
    });
  };

  return (
    <div
      onClick={handleClick}
      className="cursor-pointer bg-white text-black border border-gray-300 border-shadow-md rounded-lg hover:shadow-lg transition-shadow duration-300"
    >
      <figure className="px-4 pt-4">
        <img
          src={product.thumbnail}
          className="rounded-xl h-60 md:h-60 w-full object-fill"
          alt={product.title}
        />
      </figure>
      <div className="px-4 py-2">
        <h3 className="text-lg font-bold ml-4">{`${capitalizeFirstLetter(product.category)}`}</h3>
        <div className="flex items-start justify-between mt-2">
          <p className="text-lg font-bold">${product.price.toFixed(2)}</p>
          <RatingStar ratingValue={product.rating} className="mt-4" />
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
