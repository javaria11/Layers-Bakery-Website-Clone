import aboutImg from "../assets/menu3.jpg";

const AboutPurpose = () => {
  return (
    <section className="py-10 px-4 md:px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

        {/* Image */}
        <div className="flex justify-center">
          <img
            src={aboutImg}
            alt="About Layers"
            className="w-full max-w-sm sm:max-w-md"
          />
        </div>

        {/* Content */}
        <div>
          <p className="text-gray-600 mb-2 flex items-center text-sm sm:text-base">
            <span className="w-10 h-[1px] bg-gray-400 mr-3"></span>
            Our Purpose
          </p>

          <h2 className="text-2xl sm:text-3xl md:text-4xl mb-6">
            About <span className="text-[#B09C6D]">Layers</span>
          </h2>

          <p className="text-gray-700 leading-relaxed mb-4 text-sm sm:text-base">
            Founded in Lahore in 2020, the philosophy of Layers Bakeshop was
            simple; to create connections through desserts while striking the
            ideal balance between flavor and feeling.
          </p>

          <p className="text-gray-700 leading-relaxed mb-4 text-sm sm:text-base">
            Since the beginning, Layers has secured an irreplaceable spot in the
            hearts of people.
          </p>

          <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
            Being the quintessential representation of aesthetics and taste, a
            Layers dessert is consumed by the eyes well before delighting the
            tastebuds!
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutPurpose;
