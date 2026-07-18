import lineImg from "../assets/menu2pic.png";

const AboutIntro = () => {
  return (
    <section className="text-center py-14 px-4">
      <p className="text-gray-500 italic mb-4 text-sm sm:text-base">
        Every delicacy by 'Layers' holds a charm that enchants with every bite
      </p>

      <h2 className="text-3xl sm:text-4xl md:text-5xl mb-6 leading-snug">
        Like a Fantasy{" "}
        <span className="text-[#B09C6D]">that feels Unreal</span>
      </h2>

      <div className="flex justify-center">
        <img
          src={lineImg}
          alt="Decorative line"
          className="max-w-4xl w-full h-auto"
        />
      </div>
    </section>
  );
};

export default AboutIntro;
