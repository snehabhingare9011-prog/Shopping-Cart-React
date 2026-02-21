import React from "react";
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch } from "react-redux";
import { remove } from "../redux/slice/CartSlice";
import { toast } from "react-hot-toast";

const CartItem = ({ post }) => {
  const dispatch = useDispatch();

  function removeFromCart() {
    dispatch(remove(post.id));
    toast.success("Removed from Cart");
  }

  return (
    <div className="w-full">
      <div className="flex flex-row gap-10 items-center">

        {/* Image */}
        <div className="h-[180px] w-[180px] flex-shrink-0">
          <img
            src={post.image}
            alt={post.title}
            className="h-full w-full object-contain"
          />
        </div>

        {/* Content */}
        <div className="space-y-2 w-1/2">

          <h1 className="text-gray-800 font-semibold text-lg truncate">
            {post.title}
          </h1>

          <p className="text-gray-600 text-sm">
            {post.description.split(" ").slice(0, 12).join(" ") + "..."}
          </p>

          <div className="flex items-center justify-between">

            <div className="text-green-700 font-semibold text-lg">
              ${post.price}
            </div>

            <button
              onClick={removeFromCart}
              className="bg-red-100 hover:bg-red-200 transition p-3 rounded-full"
            >
              <RiDeleteBin6Line className="text-red-600 text-lg" />
            </button>

          </div>

        </div>
      </div>

      <div className="h-[1px] w-full bg-gray-300 my-8"></div>
    </div>
  );
};

export default CartItem;