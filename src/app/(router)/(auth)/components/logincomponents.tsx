import { motion } from "framer-motion";

const LoginPage = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex items-center space-x-10"
      >
        {/* Анимация телефона */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <img src="/phone.png" alt="Phone" className="w-64" />
        </motion.div>

        {/* Анимация формы */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="bg-white p-6 rounded-lg shadow-md w-80"
        >
          <h2 className="text-center text-2xl font-bold mb-4">Login</h2>
          <motion.input
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            type="text"
            placeholder="Username"
            className="w-full p-2 border rounded mb-3"
          />
          <motion.input
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            type="password"
            placeholder="Password"
            className="w-full p-2 border rounded mb-3"
          />
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="w-full bg-blue-500 text-white p-2 rounded"
          >
            Login
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default LoginPage;
