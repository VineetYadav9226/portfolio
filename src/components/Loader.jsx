import { motion } from "framer-motion";

function Loader() {
  return (
    <motion.div
      className="loader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      <motion.h1
        initial={{ scale: 0.5 }}
        animate={{ scale: 1 }}
        transition={{
          duration: 1,
          repeat: Infinity,
          repeatType: "reverse",
        }}
      >
        VINEET YADAV
      </motion.h1>

      <p>Loading Portfolio...</p>

      <div className="loading-bar">
        <div className="loading-fill"></div>
      </div>
    </motion.div>
  );
}

export default Loader;