import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);
    const [cursorVariant, setCursorVariant] = useState("default");
    const [cursorSize, setCursorSize] = useState({ width: 32, height: 32 });

    useEffect(() => {
        const mouseMove = (e) => {
            setMousePosition({
                x: e.clientX,
                y: e.clientY
            });
        };

        window.addEventListener("mousemove", mouseMove);

        // Add hover listeners to interactive elements
        const handleMouseOver = (e) => {
            const target = e.target;
            if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.closest('a') || target.closest('button') || target.classList.contains('cursor-pointer')) {
                setIsHovering(true);

                // Get element dimensions
                const rect = target.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height) + 20; // Make it slightly bigger

                // If the element is "big" (arbitrary threshold, e.g., > 100px), use its size
                // Otherwise use a standard hover size
                if (size > 100) {
                    setCursorSize({ width: size, height: size });
                } else {
                    setCursorSize({ width: 80, height: 80 });
                }
            }
        };

        const handleMouseOut = () => {
            setIsHovering(false);
            setCursorSize({ width: 32, height: 32 });
        };

        window.addEventListener("mouseover", handleMouseOver);
        window.addEventListener("mouseout", handleMouseOut);

        return () => {
            window.removeEventListener("mousemove", mouseMove);
            window.removeEventListener("mouseover", handleMouseOver);
            window.removeEventListener("mouseout", handleMouseOut);
        };
    }, []);

    const variants = {
        default: {
            x: mousePosition.x - 16,
            y: mousePosition.y - 16,
            height: 32,
            width: 32,
            backgroundColor: "rgba(255, 255, 255, 0.1)",
            border: "1px solid rgba(255, 255, 255, 0.5)",
            mixBlendMode: "difference"
        },
        hover: {
            x: mousePosition.x - (cursorSize.width / 2),
            y: mousePosition.y - (cursorSize.height / 2),
            height: cursorSize.height,
            width: cursorSize.width,
            backgroundColor: "rgba(255, 255, 255, 0)",
            border: "1px solid rgba(255, 255, 255, 1)",
            mixBlendMode: "normal"
        }
    };

    const dotVariants = {
        default: {
            x: mousePosition.x - 4,
            y: mousePosition.y - 4,
            opacity: 1
        },
        hover: {
            x: mousePosition.x - 4,
            y: mousePosition.y - 4,
            opacity: 0
        }
    };

    return (
        <div className="pointer-events-none fixed top-0 left-0 z-[9999] hidden md:block">
            {/* Main Cursor Circle */}
            <motion.div
                className="rounded-full fixed top-0 left-0"
                variants={variants}
                animate={isHovering ? "hover" : "default"}
                transition={{
                    type: "spring",
                    stiffness: 150,
                    damping: 15,
                    mass: 0.5
                }}
            />

            {/* Center Dot */}
            <motion.div
                className="fixed top-0 left-0 w-2 h-2 bg-white rounded-full"
                variants={dotVariants}
                animate={isHovering ? "hover" : "default"}
                transition={{
                    type: "spring",
                    stiffness: 1000,
                    damping: 50
                }}
            />
        </div>
    );
};

export default CustomCursor;
