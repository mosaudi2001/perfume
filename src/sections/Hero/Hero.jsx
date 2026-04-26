import { motion } from "framer-motion";
import "./Hero.css";
import lightImg from "../../assets/images/hero4.png";
import darkImg from "../../assets/images/hero3.png";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const item = {
  hidden: { opacity: 0, y: 50 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1]
    }
  }
};

export default function Hero() {
  const scrollToSection = () => {
    document.getElementById("collection")?.scrollIntoView({
      behavior: "smooth"
    });
  };

  return (
    <section className="hero" id="home">

      {/* BACKGROUND */}
      <div className="hero-bg">
        <img src={lightImg} alt="light perfume" className="img-light" />
        <img src={darkImg} alt="dark perfume" className="img-dark" />
      </div>

      {/* OVERLAY */}
      <div className="hero-overlay"></div>

      {/* CONTENT */}
      <motion.div
        className="container hero-content text-center"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.h1 variants={item}>VELORA</motion.h1>

        <motion.h2 variants={item}>
          Define Your Presence
        </motion.h2>

        <motion.p variants={item}>
          A luxurious fragrance crafted to leave a lasting impression of elegance and mystery
        </motion.p>

        <motion.button
          className="hero-btn"
          variants={item}
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.95 }}
          onClick={scrollToSection}
        >
          Discover the Essence
        </motion.button>
      </motion.div>

    </section>
  );
}