import cakeOne from "../assets/Homepage-3.jpeg";
import cakeTwo from "../assets/aboutus-3.jpg";

const AboutCTA = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">

      {/* Images */}
      <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
        <img
          src={cakeOne}
          alt="Layers Cake"
          className="w-full h-auto object-cover"
        />
        <img
          src={cakeTwo}
          alt="Layers Dessert"
          className="w-full h-auto object-cover"
        />
      </div>

      {/* Content */}
      <div className="text-left">
        <p className="flex items-center text-gray-500 mb-4 text-sm">
          <span className="w-12 h-px bg-gray-400 mr-3"></span>
          Creation timelines for the standard
        </p>

        <h2 className="text-3xl md:text-4xl font-semibold mb-6 leading-snug">
          if you have <br />
          questions <span className="text-[#b09c6d]">contact</span> <br />
          <span className="text-[#b09c6d]">us</span>
        </h2>

        <p className="text-gray-700 leading-relaxed mb-5">
          Layers is aiming to disrupt the cake market in Pakistan with
          decadent flavors and irresistible bakery items.
        </p>

        <p className="text-gray-700 leading-relaxed mb-6">
          Our experts care for your taste buds and put their heart into
          creating rich, creamy, and beautiful desserts.
        </p>

        <a
          href="/contact"
          className="inline-block w-[80%] text-center bg-[#b09c6d] text-white py-2 hover:bg-[#8e7d57] transition"
        >
          CONTACT US
        </a>
      </div>

    </section>
  );
};

export default AboutCTA;
