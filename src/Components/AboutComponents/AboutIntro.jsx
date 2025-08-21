import { ShoppingBag, Users, Baby } from "lucide-react"; // You can replace icons if needed

const categories = [
  {
    title: "For Men",
    icon: <Users size={26} className="text-indigo-500 mr-2" />,
    image: "/Menoutfit.jpg",
    description:
      "From tailored formals to everyday streetwear, our men’s collection redefines confidence, comfort, and contemporary style.",
  },
  {
    title: "For Women",
    icon: <ShoppingBag size={26} className="text-pink-500 mr-2" />,
    image: "/Womenoutfit.jpg",
    description:
      "Bold, elegant, and effortless — discover women’s fashion that celebrates individuality with every detail and print.",
  },
  {
    title: "For Kids",
    icon: <Baby size={26} className="text-yellow-500 mr-2" />,
    image: "/Kidsoutfit.jpg",
    description:
      "Colorful, cozy, and durable — our kidswear collection is made for play, fun, and endless everyday adventures.",
  },
];

export default function AboutIntro() {
  return (
    <section className="bg-[#E9E9E9] px-6 sm:px-10 md:px-20 py-24 space-y-24">
      {/* Intro Heading */}
      <div className="text-center mb-10 relative bottom-20">
        <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-800 via-yellow-800 to-gray-600 bg-clip-text text-transparent">
          Fashion for Every Body, Every Day
        </h2>
        <p className="text-gray-600 text-lg sm:text-xl max-w-2xl mx-auto">
          At <span className="text-indigo-700 ">WardrobeX</span>, we're not just
          delivering clothes — we're delivering confidence, comfort, and
          creativity. Discover handpicked fashion tailored for everyone in your
          family.
        </p>
      </div>

      {/* Sections */}
      {categories.map((item, index) => (
        <div
          key={index}
          className={`flex flex-col lg:flex-row items-center gap-10 ${
            index % 2 !== 0 ? "lg:flex-row-reverse" : ""
          }`}
        >
          {/* Image Section */}
          <div className="w-full lg:w-1/3">
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-[320px] sm:h-[360px] md:h-[400px] object-cover rounded-xl shadow-md"
            />
          </div>

          {/* Text Section */}
          <div className="w-full lg:w-1/2">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4 flex items-center">
              {item.icon}
              <span className="bg-gradient-to-r from-purple-800 via-yellow-800 to-gray-600 bg-clip-text text-transparent">
                {item.title}
              </span>
            </h3>
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
              {item.description}
            </p>
          </div>
        </div>
      ))}
    </section>
  );
}
