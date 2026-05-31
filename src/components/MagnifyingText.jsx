import React from 'react';
import { motion } from 'framer-motion';

const MagnifyingText = ({ children, className = "" }) => {
    return (
        <motion.div
            className={`inline-block cursor-pointer ${className}`}
            whileHover={{ scale: 1.1, color: "#8b5cf6" }} // Using a purple hex code or tailwind variable if possible, hardcoding hex for framer motion safety or use className transition
            transition={{ type: "spring", stiffness: 300, damping: 10 }}
        >
            {children}
        </motion.div>
    );
};

export default MagnifyingText;
