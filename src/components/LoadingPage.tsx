import { motion } from "framer-motion";

const LoadingPage = () => {
  return (
    <div className="h-screen w-full flex flex-col justify-center items-center bg-white text-white overflow-hidden">
      <motion.img
        src="/logo.png" // ganti dengan logo kamu di folder public
        alt="Logo"
        initial={{ opacity: 0, scale: 5 }}
        animate={{ opacity: 1, scale: 3 }}
        exit={{ opacity: 0, scale: 1.2 }}
        transition={{ duration: 3, ease: "easeInOut" }}
        className="w-24 h-24"
      />
      <motion.p
        className="mt-4 text-lg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        Loading...
      </motion.p>
    </div>
  );
};

export default LoadingPage;
