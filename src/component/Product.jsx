import { remove, add } from "../redux/slice/CartSlice";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-hot-toast";

const Product = ({ card }) => {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart.cart);
  const title = card?.title || "";

  function removeFromCart() {
    dispatch(add(card)); 
    toast.error("Item removed Successfully");
    dispatch(remove(card.id));
  }

  function addToCart() {
    dispatch(add(card));
    toast.success("Item added Successfully");
  }

  return (
    <div className="flex flex-col justify-between bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 p-5 border border-gray-100 gap-4">
      
      {/* Title */}
      <h1 className="text-gray-800 font-semibold text-lg text-center truncate">
        {title}
      </h1>

      {/* Description */}
      <p className="text-gray-500 text-sm text-center">
        {card?.description.substring(0, 65)}...
      </p>

      {/* Image */}
      <div className="h-[180px] w-full flex items-center justify-center bg-gray-50 rounded-xl overflow-hidden">
        <img
          src={card?.image}
          alt="product"
          className="max-h-full object-contain transition-transform duration-300 hover:scale-105"
        />
      </div>

      {/* Price & Button */}
      <div className="flex justify-between items-center mt-3">
        <h1 className="text-green-600 font-bold text-lg">
          ${card?.price}
        </h1>

        {cart.some((p) => p.id === card.id) ? (
          <button
            onClick={removeFromCart}
            className="px-4 py-1 text-xs font-semibold uppercase border border-red-500 text-red-500 rounded-full hover:bg-red-500 hover:text-white transition-all duration-300"
          >
            Remove
          </button>
        ) : (
          <button
            onClick={addToCart}
            className="px-4 py-1 text-xs font-semibold uppercase border border-green-600 text-green-600 rounded-full hover:bg-green-600 hover:text-white transition-all duration-300"
          >
            Add
          </button>
        )}
      </div>
    </div>
  );
};

export default Product;