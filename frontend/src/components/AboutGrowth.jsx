import growthImg from "../assets/aboutus-2.jpg";

const AboutGrowth = () => {
  return (
    <section className="px-4 md:px-8 lg:px-16 py-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

        {/* Content */}
        <div className="order-2 lg:order-1">
          <p className="text-gray-600 mb-3 flex items-center text-sm sm:text-base">
            <span className="w-8 h-[1px] bg-gray-400 mr-2"></span>
            Reaching Nationwide
          </p>

          <h2 className="text-2xl sm:text-3xl md:text-4xl mb-6">
            Growing &{" "}
            <span className="text-[#B09C6D]">Expanding</span>
          </h2>

          <p className="text-gray-700 leading-relaxed mb-4 text-sm sm:text-base">
            The love for Layers has only blossomed with time. We now have 32
            stores in different locations including Lahore, Islamabad,
            Peshawar, Faisalabad, Sialkot and Gujranwala.
          </p>

          <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
            Our dream to bake the best desserts in town continues to flourish,
            creating a sweet escape for dessert lovers.
          </p>
        </div>

        {/* Image */}
        <div className="flex justify-center order-1 lg:order-2">
          <img
            src={growthImg}
            alt="Growing Layers"
            className="w-full max-w-xs sm:max-w-sm md:max-w-md"
          />
        </div>

      </div>
    </section>
  );
};

export default AboutGrowth;
