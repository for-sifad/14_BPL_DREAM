
import banner from "../../assets/banner-main.png";
import bgShadow from "../../assets/bg-shadow.png";

const Banner = () => {
  return (
    <section
      id="home"
      className="max-w-6xl mx-auto px-4"
    >
      <div
        className="rounded-2xl bg-black bg-cover bg-center bg-no-repeat px-5 py-10 md:py-32 text-center flex flex-col items-center justify-center"
        style={{
          backgroundImage: `url(${bgShadow})`,
        }}
      >
        {/* Banner Image */}
        <img
          src={banner}
          alt="Cricket Equipment"
          className="w-28 md:w-32 object-contain mb-3"
        />

        {/* Heading */}
        <h1 className="text-white text-xl md:text-2xl font-bold mb-2">
          Assemble Your Ultimate Dream 11 Cricket Team
        </h1>

        {/* Subtitle */}
        <p className="text-gray-300 text-sm md:text-base mb-5">
          Beyond Boundaries Beyond Limits
        </p>

        {/* Claim Credit Button */}
        <button className="bg-[#DFFF00] text-black font-semibold text-xs px-5 py-3 rounded-xl border-4 border-[#DFFF00]/20 outline outline-1 outline-[#DFFF00] hover:bg-lime-300 transition-all">
          Claim Free Credit
        </button>
      </div>
    </section>
  );
};

export default Banner;
