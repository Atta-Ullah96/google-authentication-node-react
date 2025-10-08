// ToastContext.jsx
import  { createContext, useContext, useState } from "react";

import { ImCross } from "react-icons/im";
import { motion, AnimatePresence } from "framer-motion";

const ToastContext = createContext();

export const useToast = () => useContext(ToastContext);

export const ToastProvider = (props) => {
    const {children} = props;
  const [toast, setToast] = useState(null);

  const showToast = ({ type = "success", message }) => {
    setToast({ type, message });
  };

  const closeToast = () => setToast(null);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {/* Toast notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            className={`fixed top-0 left-1/2 -translate-x-1/2 z-50 w-full max-w-md p-4 text-white flex justify-between items-center rounded-b-2xl shadow-lg
              ${toast.type === "success" ? "bg-green-600" : "bg-red-600"}
            `}
          >
            <span>{toast.message}</span>
            <button onClick={closeToast}>
              <ImCross className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </ToastContext.Provider>
  );
};
