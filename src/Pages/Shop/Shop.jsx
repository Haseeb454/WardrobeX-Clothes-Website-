import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCart } from "../../Context/CartContext"; // Cart context import
import { useNavigate } from "react-router-dom"; // Navigation for redirect

gsap.registerPlugin(ScrollTrigger);

const getDescription = (category, item) => {
  const descriptions = {
    Men: "Premium fabrics, stylish cuts for every day.",
    Women: "Elegant designs blending tradition and comfort.",
    Kids: "Soft, playful outfits perfect for active kids.",
  };
  return `${item} — ${descriptions[category]}`;
};

const productData = {
  Men: [
    {
      item: "T-shirt",
      img: "https://teetall.pk/cdn/shop/products/1665193940dd52abe794d6cc4fb8df2596634f9e66_thumbnail_750x_77d73341-f0e2-4afd-bd7d-b0addfcb17a8.webp?v=1680370242",
      price: 29.99,
      original: 39.99,
    },
    {
      item: "Casual Shirt",
      img: "https://images-cdn.ubuy.co.in/6621c81885d4910d0a49cd4b-coofandy-men-39-s-casual-shirts.jpg",
      price: 34.99,
      original: 44.99,
    },
    {
      item: "Coat",
      img: "https://images.quince.com/2jwgfL44HGfezQTXsQN0v5/96f61f97497c002cc86bf0d55d53b8a2/M-JKT-75-TRBLK-01_EDITED.jpg?w=758&q=50&h=948&reqOrigin=website-ssr",
      price: 59.99,
      original: 79.99,
    },
    {
      item: "Jeans",
      img: "https://offduty.in/cdn/shop/products/ff2def08-93ae-4984-89e8-8352dea110da_540x.jpg?v=1676893036",
      price: 39.99,
      original: 49.99,
    },
  ],
  Women: [
    {
      item: "Kurta",
      img: "https://m.media-amazon.com/images/I/91k3LY1f3zL._UY1100_.jpg",
      price: 28.99,
      original: 35.99,
    },
    {
      item: "Shirt",
      img: "https://999.com.pk/cdn/shop/products/46_3e279458-d67c-4f17-b243-d160c647df25.jpg?v=1619804868",
      price: 25.99,
      original: 31.99,
    },
    {
      item: "Jeans",
      img: "https://essentia.com.pk/cdn/shop/files/JPT1088-026-LBL_2.jpg?v=1752497142",
      price: 32.99,
      original: 39.99,
    },
    {
      item: "Kurta 2",
      img: "https://d30fs77zq6vq2v.cloudfront.net/product/515x772/13102023/hrw09334_1697002800-888737007885.jpg",
      price: 30.99,
      original: 38.99,
    },
  ],
  Kids: [
    {
      item: "Kids T-shirt",
      img: "https://hutch.pk/cdn/shop/files/T-Shirt-Yellow-3yr-1.jpg?v=1714531284",
      price: 19.99,
      original: 24.99,
    },
    {
      item: "Pants Outfit",
      img: "https://www.mumkins.in/cdn/shop/products/boys-jeans-bl062461c-lightblue-4.jpg?v=1651205311",
      price: 22.99,
      original: 29.99,
    },
    {
      item: "Casual Shirt",
      img: "https://blog.g3fashion.com/wp-content/uploads/2020/07/checks-shirt-for-little-boys-e1597744644333.jpg",
      price: 21.99,
      original: 26.99,
    },
    {
      item: "Jeans Outfit",
      img: "https://i.pinimg.com/736x/4f/91/d4/4f91d42cfb3cdc4d137817c263c2699d.jpg",
      price: 23.99,
      original: 31.99,
    },
  ],
};

function ProductCard({ data, onAddToCart }) {
  const { img, category, title, description, price, original } = data;
  const discount = Math.round(((original - price) / original) * 100);

  return (
    <div className="bg-white rounded-3xl shadow-md border overflow-hidden relative transition-transform transform hover:scale-[1.02] hover:shadow-xl duration-300">
      {discount > 0 && (
        <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-full z-10">
          {discount}% OFF
        </span>
      )}
      <div className="w-full h-64 overflow-hidden">
        <img
          src={img}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
      </div>
      <div className="p-4">
        <p className="text-xs uppercase text-indigo-500 font-medium">{category}</p>
        <h3 className="text-base font-semibold text-gray-800 mb-1 truncate">{title}</h3>
        <p className="text-sm text-gray-600">{description}</p>
        <div className="flex justify-between items-center mt-3">
          <span className="text-red-600 line-through text-sm">${original}</span>
          <span className="text-lg font-bold text-gray-900">${price}</span>
        </div>
        <button
          onClick={() => onAddToCart(data)}
          className="w-full mt-4 bg-black text-white py-2 rounded-full text-sm hover:bg-gray-900 hover:scale-[1.02] transition-transform duration-300 cursor-pointer"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { addToCart } = useCart(); // context se cart functions
  const navigate = useNavigate(); // navigation
  const productRef = useRef([]);

  const allProducts = Object.entries(productData).flatMap(([cat, arr]) =>
    arr.map((it, i) => ({
      id: `${cat}-${i}`,
      category: cat,
      title: `${cat} ${it.item}`,
      description: getDescription(cat, it.item),
      img: it.img,
      price: it.price,
      original: it.original,
    }))
  );

  const filtered =
    selectedCategory === "All"
      ? allProducts
      : allProducts.filter((p) => p.category === selectedCategory);

  const handleAddToCart = (product) => {
    addToCart(product); // context cart me add
    navigate("/cart"); // cart page pe le jao
  };

  useEffect(() => {
    productRef.current.forEach((el, idx) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%" },
          delay: idx * 0.04,
        }
      );
    });
  }, [filtered]);

  return (
    <section className="min-h-screen bg-[#E9E9E9] py-12 px-4 md:px-10">
      <div className="text-center mb-15 mt-15">
        <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-800 to-pink-600 mb-2">
          Explore Our Collection
        </h2>
        <div className="w-20 h-1 bg-indigo-500 mx-auto rounded-full mb-3"></div>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Browse Men, Women & Kids collections with curated styles.
        </p>
      </div>

      <div className="flex justify-center gap-4 mb-15 flex-wrap relative bottom-5">
        {["All", "Men", "Women", "Kids"].map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-2.5 rounded-full text-sm font-medium border transition duration-300 shadow-sm ${
              selectedCategory === cat
                ? "bg-black text-white"
                : "bg-white text-black hover:bg-gray-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filtered.map((prod, idx) => (
          <div key={prod.id} ref={(el) => (productRef.current[idx] = el)}>
            <ProductCard data={prod} onAddToCart={handleAddToCart} />
          </div>
        ))}
      </div>
    </section>
  );
}
