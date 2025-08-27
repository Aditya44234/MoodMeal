import { motion } from "framer-motion";

export const Loader = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="flex justify-center items-center col-span-2 py-8"
  >
    <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin" />
  </motion.div>
);
