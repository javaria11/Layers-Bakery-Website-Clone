import { Link } from "react-router-dom";
import banner from "../assets/menubanner.jpg";

const ContactBanner = () => {
  return (
      <section className="relative h-[320px] overflow-hidden">
    <img
      src={banner}
      alt="About Banner"
      className="absolute inset-0 w-full h-full object-cover"
    />

    <div className="relative z-10 flex flex-col items-center justify-center h-full text-white">
      <h1 className="text-4xl font-bold">Contact Us</h1>

      <p className="text-sm mt-1">
        <Link
          to="/"
          className="font-semibold hover:text-gray-300 transition"
        >
          Home
        </Link>
        <span className="mx-2">/</span>
        <span>Contact Us</span>
      </p>
    </div>
  </section>
  )
}

export default ContactBanner





