import { useSelector } from "react-redux";
import CartItem from "../component/CartItem";
import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";

const Cart = () => {
  const [totalAmount, setTotalAmount] = useState(0);
  const cart = useSelector((state) => state.cart.cart);

  useEffect(() => {
    const total =
      cart.length > 0
        ? cart.reduce((acc, curr) => acc + curr.price, 0)
        : 0;

    setTotalAmount(total);
  }, [cart]);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6">
      {cart.length > 0 ? (
        <div className="max-w-6xl mx-auto flex gap-12">
          
          {/* LEFT SIDE – CART ITEMS */}
          <div className="flex-1 space-y-10">
            {cart.map((post) => (
              <CartItem key={post.id} post={post} />
            ))}
          </div>

          {/* RIGHT SIDE – SUMMARY */}
          <div className="w-[350px] bg-white p-6 rounded-xl shadow-md h-fit sticky top-24">
            <div>
              <p className="text-green-600 uppercase font-semibold">
                Your Cart
              </p>
              <h2 className="text-green-700 text-3xl font-bold mb-4">
                Summary
              </h2>
              <p className="font-semibold text-gray-700">
                Total Items: {cart.length}
              </p>
            </div>

            <div className="mt-8 border-t pt-6">
              <p className="text-lg font-semibold mb-4">
                Total Amount: ${totalAmount}
              </p>

              <button className="w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-2 rounded-lg transition duration-300">
                CheckOut Now
              </button>
            </div>
          </div>

        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-[60vh]">
          <p className="font-semibold text-xl mb-4">
            Your Cart is Empty
          </p>
          <NavLink to="/">
            <button className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-lg transition">
              Shop Now
            </button>
          </NavLink>
        </div>
      )}
    </div>
  );
};

export default Cart;