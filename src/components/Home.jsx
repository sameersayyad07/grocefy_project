import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="font-sans">
      <section
        className="flex flex-col md:flex-row items-center justify-between bg-orange-50 px-8 md:px-16 py-12" >
        <div className="bg-white/80 p-6 md:p-10 rounded-2xl shadow-lg max-w-lg">
          <p className="text-sm text-orange-600 font-semibold mb-2">
            Export Best Quality...
          </p>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight text-gray-800">
            Tasty Organic <br />
            <span className="text-orange-600">Fruits & Veggies</span> <br /> In
            Your City
          </h1>
          <p className="text-gray-600 mt-3">
            Bred for a high content of beneficial substances. Our products are
            all fresh and healthy.
          </p>
          <button
            onClick={() => navigate("/register")}
            className="mt-5 bg-orange-600 text-white px-6 py-3 rounded-lg shadow hover:bg-orange-700 transition">
            Shop Now
          </button>
        </div>

        <div>
          <img src='/images/grocery.png' alt="Basket of Veggies" className="w-[500px] md:w-[580px] drop-shadow-xl"/>
        </div>
      </section>
     

      <section className="bg-white py-12 px-6 md:px-16 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Why Choose <span className="text-orange-600">Grocify?</span>
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-8 text-lg md:text-xl">
          We are your one-stop online grocery store offering fresh fruits, vegetables, dairy, 
          and meat products sourced from trusted local farms. Our mission is to make healthy 
          living convenient and affordable. Shop with us and enjoy fast delivery, premium quality, 
          and unbeatable prices!
        </p>

        <div className="flex flex-col md:flex-row justify-center gap-6">
          <div className="bg-orange-50 p-6 rounded-2xl shadow-md w-64">
            <h3 className="font-bold text-lg mb-2">Fresh Products</h3>
            <p className="text-gray-600">
              Only the freshest items picked for you daily from local farms.
            </p>
          </div>
          <div className="bg-orange-50 p-6 rounded-2xl shadow-md w-64">
            <h3 className="font-bold text-lg mb-2">Fast Delivery</h3>
            <p className="text-gray-600">
              Get your groceries delivered quickly and safely to your doorstep.
            </p>
          </div>
          <div className="bg-orange-50 p-6 rounded-2xl shadow-md w-64">
            <h3 className="font-bold text-lg mb-2">Best Prices</h3>
            <p className="text-gray-600">
              Affordable pricing on all categories, every day.
            </p>
          </div>
        </div>
      </section>


      <section className="text-center py-12 px-6 md:px-16 bg-white">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
          Shop by <span className="text-orange-600">Category</span>
        </h2>
        <p className="text-gray-600 mb-10">
          Choose from a wide variety of fresh, organic, and high-quality items.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
    

          <div className="bg-orange-50 p-6 rounded-2xl shadow hover:shadow-lg transition">
            <img src="/images/fruits-and-veggies.png" alt="Fruits & Veggies"  className="w-full h-48 object-cover rounded-xl"/>
            <h3 className="text-xl font-bold text-gray-800 mt-4">
              Fruits & Veggies </h3>
            <p className="text-gray-600 mt-2">
              Fresh organic produce sourced daily from local farms.
            </p>
            <button onClick={() => navigate("/products/fruits")}
              className="mt-4 bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition"> See All
            </button>
          </div>

          <div className="bg-orange-50 p-6 rounded-2xl shadow hover:shadow-lg transition">
            <img src="/images/dairy-and-eggs.png" alt="Dairy & Eggs" className="w-full h-48 object-cover rounded-xl" />
            <h3 className="text-xl font-bold text-gray-800 mt-4"> Dairy & Eggs </h3>
            <p className="text-gray-600 mt-2">
              Wholesome daily products and free-range eggs from trusted farms.
            </p>
            <button onClick={() => navigate("/products/dairy")}
              className="mt-4 bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition"> See All
            </button>
          </div>

  
          <div className="bg-orange-50 p-6 rounded-2xl shadow hover:shadow-lg transition">
            <img src="/images/meat-and-seafood.png" alt="Meat & Seafood" className="w-full h-48 object-cover rounded-xl" />
            <h3 className="text-xl font-bold text-gray-800 mt-4"> Meat & Seafood </h3>
            <p className="text-gray-600 mt-2">
              High-quality meat and seafood — fresh cuts, marinated options, and more.
            </p>
            <button onClick={() => navigate("/products/meat")}
              className="mt-4 bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition">  See All
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
