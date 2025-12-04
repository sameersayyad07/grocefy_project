import React from "react";
import { useParams } from "react-router-dom";

const productData = {
  fruits: [
    { name: "Strawberry", price: 3.0, weight: "500g", image: "/images/strawberry.png" },
    { name: "Pineapple", price: 3.0, weight: "1kg", image: "/images/pineapple.png" },
    { name: "Lettuce", price: 4.0, weight: "1kg", image: "/images/lettuce.png" },
    { name: "Kiwi", price: 2.05, weight: "250g", image: "/images/kiwi.png" },
    { name: "Kale", price: 2.05, weight: "250g", image: "/images/kale.png" },
    { name: "Grapes", price: 2.05, weight: "250g", image: "/images/grapes.png" },
    { name: "Eggplant", price: 2.05, weight: "250g", image: "/images/eggplant.png" },
    { name: "Cabbage", price: 2.05, weight: "250g", image: "/images/cabbage.png" },
    { name: "Broccoli", price: 2.05, weight: "250g", image: "/images/broccoli.png" },
    { name: "Banana", price: 2.05, weight: "1 Dozen", image: "/images/banana.png" },
  ],
  dairy: [
    { name: "Butter", price: 1.8, weight: "500g", image: "/images/butter.png" },
    { name: "Cheese", price: 2.0, weight: "500g", image: "/images/cheese.png" },
    { name: "Condensed Milk", price: 1.9, weight: "1L", image: "/images/condensed-milk.png" },
    { name: "Eggs", price: 1.8, weight: "1 dozen", image: "/images/eggs.png" },
    { name: "Milk", price: 2.8, weight: "1L", image: "/images/milk.png" },
    { name: "Ricotta Cheese", price: 5.8, weight: "500g", image: "/images/ricotta-cheese.png" },
    { name: "Slice Cheese", price: 3.0, weight: "500g", image: "/images/slice-cheese.png" },
    { name: "Tofu", price: 6.3, weight: "500g", image: "/images/tofu.png" },
    { name: "Yogurt", price: 2.8, weight: "250g", image: "/images/yogurt.png" },
  ],
  meat: [
    { name: "Tilapia", price: 5.5, weight: "1kg", image: "/images/tilapia.png" },
    { name: "Shrimp", price: 9.0, weight: "1kg", image: "/images/shrimp.png" },
    { name: "Salmon", price: 6.0, weight: "1kg", image: "/images/salmon.png" },
    { name: "Chicken", price: 10.0, weight: "1kg", image: "/images/chicken-breast.png" },
    { name: "Mutton", price: 18.0, weight: "1kg", image: "/images/meat-and-seafood.png" },
    { name: "Beef", price: 6.0, weight: "1kg", image: "/images/beef.png" },
  ],
};

const Products = ({ addToCart }) => {
  const { category } = useParams();
  const items = productData[category] || [];

  const categoryTitles = {
    fruits: "Fruits & Vegetables",
    dairy: "Dairy & Eggs",
    meat: "Meat & Seafood",
  };

  const categoryImages = {
    fruits: "/public/images/fruits-banner.jpg",
    dairy: "/images/dairy-banner.jpg",
    meat: "/images/seafood-banner.jpg",
  };

  return (
    <div className="bg-gray-50 min-h-screen">

      <div
        className="relative w-full h-64 bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: `url(${categoryImages[category]})`,
        }}>
        <div className="absolute inset-0 bg-blue bg-opacity-10"></div>

        <h2 className="relative z-10 text-3xl font-bold text-black bg-white px-6 py-3 rounded-xl shadow-lg"> {categoryTitles[category]}
        </h2>

      </div>

   
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 justify-items-center px-8 py-10">
        {items.map((item, index) => (
          <div key={index}
            className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-200 p-5 w-64 text-center">
            <img src={item.image} alt={item.name}
              className="w-full h-40 object-contain mb-4"/>
            <h3 className="text-xl font-semibold text-gray-800">{item.name}</h3>
            <p className="text-gray-700 text-lg mt-2"> price : ${item.price.toFixed(2)}</p>
            <p className="text-gray-500 mt-1"> weight : {item.weight}</p>

            <button onClick={() => addToCart(item)}
              className="mt-4 bg-orange-500 text-white px-5 py-2 rounded-md hover:bg-orange-600 transition">Shop Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
