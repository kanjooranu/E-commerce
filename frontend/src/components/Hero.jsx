import { motion } from "framer-motion";
import "./Hero.css";
const floatAnimation = {
  animate: {
    y: [0, -20, 0],
    rotate: [-3, 3, -3],
  },
  transition: {
    duration: 5,
    repeat: Infinity,
  },
};

export default function Hero() {
  return (
    <section className="hero">

      {/* Background Glow */}
      <div className="glow glow1"></div>
      <div className="glow glow2"></div>

      {/* Floating Items */}
      <motion.div className="float-item headphone" {...floatAnimation}>
        🎧
      </motion.div>

      <motion.div className="float-item watch" {...floatAnimation}>
        ⌚
      </motion.div>

      <motion.div className="float-item mouse" {...floatAnimation}>
        🖱️
      </motion.div>

      <motion.div className="float-item keyboard" {...floatAnimation}>
        ⌨️
      </motion.div>

      <motion.div className="float-item phone" {...floatAnimation}>
        📱
      </motion.div>

      <motion.div className="float-item camera" {...floatAnimation}>
        📷
      </motion.div>

      <motion.div
        className="discount-tag"
        animate={{
          rotate: [-8, 8, -8],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
      >
        🔥 40% OFF
      </motion.div>

      <motion.div
        className="discount-tag second"
        animate={{
          rotate: [8, -8, 8],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
      >
        ⚡ HOT DEAL
      </motion.div>

      {/* Main Content */}

      <div className="hero-content">

        <span className="hero-badge">
          🚀 New Season Collection
        </span>

        <h1>
          Discover Tech
          <br />
          You'll Love
        </h1>

        <p>
          Premium gadgets, electronics and accessories
          curated for modern lifestyles.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">
            Shop Now
          </button>

          <button className="secondary-btn">
            Explore Deals
          </button>
        </div>

        <div className="stats">

          <div className="stat-card">
            <h2>500+</h2>
            <p>Customers</p>
          </div>

          <div className="stat-card">
            <h2>4.8★</h2>
            <p>Ratings</p>
          </div>

          <div className="stat-card">
            <h2>24h</h2>
            <p>Dispatch</p>
          </div>

        </div>

      </div>

    </section>
  );
}