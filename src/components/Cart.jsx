import React, { useState } from "react";
import toast from "react-hot-toast";

const Cart = ({ cart, setCart }) => {
  const [discount] = useState(0.1);

  
  const removeItem = (index) => {
    const updatedCart = cart.filter((_, i) => i !== index);
    setCart(updatedCart);
    toast.success("Item removed from cart!");
  };

  
  const handleBuyNow = async () => {
    if (cart.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }

    try {
     
      for (const item of cart) {
        await fetch("http://localhost:4200/purchased", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(item),
        });
      }

      toast.success("Items bought successfully!");
      setCart([]); 
    } catch (error) {
      toast.error("Failed to complete purchase!");
      console.error(error);
    }
  };

  const totalPrice = cart.reduce((total, item) => total + item.price, 0);
  const discountedPrice = totalPrice * (1 - discount);

  return (
    <div className="p-10 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold mb-6 text-center">Your Cart</h2>

      {cart.length === 0 ? (
        <p className="text-gray-600 text-center">No items added yet.</p>
      ) : (
        <div className="flex flex-col gap-6 items-center">
          {cart.map((item, index) => (
            <div
              key={index}
              className="border w-full md:w-96 rounded-xl p-4 shadow-md flex justify-between items-center hover:shadow-lg transition"  >
              <div className="flex items-center gap-4">
                <img src={item.image} alt={item.name}
                  className="w-20 h-20 object-contain rounded-lg" />
                <div className="text-left">
                  <h3 className="font-bold text-lg">{item.name}</h3>
                  <p className="text-gray-700">${item.price.toFixed(2)}</p>
                  <p className="text-gray-500">{item.weight}</p>
                  <p className="text-green-600 font-semibold">
                    Discount: {(discount * 100).toFixed(0)}%
                  </p>
                </div>
              </div>
              <button onClick={() => removeItem(index)}
                className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 transition" > Remove
              </button>
            </div>
          ))}

          {/* Total & Buy Now */}
          <div className="mt-6 w-full md:w-96 p-6 bg-white rounded-xl shadow-md flex flex-col gap-4">
            <p className="text-gray-700 text-lg">
              Total Price: <span className="font-bold">${totalPrice.toFixed(2)}</span>
            </p>
            <p className="text-green-600 text-lg font-semibold">
              Price after Discount: ${discountedPrice.toFixed(2)}
            </p>
            <button onClick={handleBuyNow}
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition"> Buy Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
