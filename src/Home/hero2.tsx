import { Link } from "react-router-dom";
import cardImg from "../assets/pngtree.png";
import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <>
    <section className="relative bg-white overflow-hidden w-full">
  <div className="flex flex-col lg:flex-row items-center">

    {/* Left Side: Animated Text */}
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="w-full lg:w-1/2 px-6 lg:px-16 py-16"
    >
      <h1 className="text-3xl uppercase lg:text-5xl font-extrabold text-blue-500 mb-6 mt-[100px] leading-tight">
        Fund Your Account & Explore
        <br />
        Multiple Crypto Opportunities
      </h1>

      <p className="text-gray-700 mb-6 text-base lg:text-lg">
        Vantrex Capital bridges modern finance with the
        evolving world of cryptocurrency. Fund your account
        and explore opportunities across multiple digital
        assets, including <strong>Bitcoin, Ethereum, Litecoin,
        USDT, and other cryptocurrencies.</strong> Discover
        crypto mining, staking, and digital asset investment
        opportunities, all through one convenient platform.
        Our goal is to make accessing and managing your
        digital assets simple, seamless, and transparent.
        Explore the possibilities of the cryptocurrency
        market with Vantrex Capital.
      </p>

      <Link to="/signup">
        <button className="bg-green-400 text-white px-6 py-3 font-semibold rounded hover:bg-black transition">
          EXPLORE CRYPTO NOW
        </button>
      </Link>
    </motion.div>

    {/* Right Side: Bouncing Image */}
    <motion.div
      animate={{
        y: [0, -15, 0],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="w-full lg:w-1/2"
    >
      <img
        src={cardImg}
        alt="Multiple cryptocurrency assets and digital investment opportunities"
        className="w-full h-full object-cover"
      />
    </motion.div>

  </div>
</section>
    </>
  );
};

export default HeroSection;
