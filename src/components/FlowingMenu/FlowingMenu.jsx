import React from 'react';
import { gsap } from 'gsap';

import './FlowingMenu.css';

function FlowingMenu({ items = [] }) {
    return (
        <div className="menu-wrap">
            <nav className="menu">
                {items.map((item, idx) => (
                    <MenuItem key={idx} {...item} />
                ))}
            </nav>
        </div>
    );
}

function MenuItem({ link, text, image }) {
    const itemRef = React.useRef(null);
    const marqueeRef = React.useRef(null);
    const marqueeInnerRef = React.useRef(null);

    const animationDefaults = { duration: 0.4, ease: 'power3.out' };

    const findClosestEdge = (mouseX, mouseY, width, height) => {
        const topEdgeDist = distMetric(mouseX, mouseY, width / 2, 0);
        const bottomEdgeDist = distMetric(mouseX, mouseY, width / 2, height);
        return topEdgeDist < bottomEdgeDist ? 'top' : 'bottom';
    };

    const distMetric = (x, y, x2, y2) => {
        const xDiff = x - x2;
        const yDiff = y - y2;
        return xDiff * xDiff + yDiff * yDiff;
    };

    const isHoveredRef = React.useRef(false);
    const mousePosRef = React.useRef({ x: 0, y: 0 });

    React.useEffect(() => {
        const onMouseMove = (e) => {
            mousePosRef.current = { x: e.clientX, y: e.clientY };
        };
        window.addEventListener('mousemove', onMouseMove);
        return () => window.removeEventListener('mousemove', onMouseMove);
    }, []);

    React.useEffect(() => {
        let rafId;
        const onScroll = () => {
            if (!itemRef.current) return;

            // Use requestAnimationFrame to throttle the check
            cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(() => {
                const { x, y } = mousePosRef.current;
                // Optimization: Only check if the mouse is actually within the viewport
                if (x < 0 || y < 0 || x > window.innerWidth || y > window.innerHeight) return;

                const el = document.elementFromPoint(x, y);
                const isOver = itemRef.current.contains(el);

                if (isOver && !isHoveredRef.current) {
                    handleMouseEnter({ clientX: x, clientY: y });
                } else if (!isOver && isHoveredRef.current) {
                    handleMouseLeave({ clientX: x, clientY: y });
                }
            });
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', onScroll);
            cancelAnimationFrame(rafId);
        };
    }, []);

    const handleMouseEnter = ev => {
        if (!itemRef.current || !marqueeRef.current || !marqueeInnerRef.current) return;
        isHoveredRef.current = true;
        const rect = itemRef.current.getBoundingClientRect();
        const x = ev.clientX - rect.left;
        const y = ev.clientY - rect.top;
        const edge = findClosestEdge(x, y, rect.width, rect.height);

        gsap
            .timeline({ defaults: animationDefaults })
            .set(marqueeRef.current, { y: edge === 'top' ? '-101%' : '101%' }, 0)
            .set(marqueeInnerRef.current, { y: edge === 'top' ? '101%' : '-101%' }, 0)
            .to([marqueeRef.current, marqueeInnerRef.current], { y: '0%' }, 0);
    };

    const handleMouseLeave = ev => {
        if (!itemRef.current || !marqueeRef.current || !marqueeInnerRef.current) return;
        isHoveredRef.current = false;
        const rect = itemRef.current.getBoundingClientRect();
        const x = ev.clientX - rect.left;
        const y = ev.clientY - rect.top;
        const edge = findClosestEdge(x, y, rect.width, rect.height);

        gsap
            .timeline({ defaults: animationDefaults })
            .to(marqueeRef.current, { y: edge === 'top' ? '-101%' : '101%' }, 0)
            .to(marqueeInnerRef.current, { y: edge === 'top' ? '101%' : '-101%' }, 0);
    };

    const repeatedMarqueeContent = Array.from({ length: 4 }).map((_, idx) => (
        <React.Fragment key={idx}>
            <span className="marquee__text">{text}</span>
            <div className="marquee__img" style={{ backgroundImage: `url(${image})` }} />
        </React.Fragment>
    ));

    return (
        <div
            className="menu__item"
            ref={itemRef}
            onPointerEnter={handleMouseEnter}
            onPointerLeave={handleMouseLeave}
        >
            <a className="menu__item-link" href={link}>
                {text}
            </a>
            <div className="marquee" ref={marqueeRef}>
                <div className="marquee__inner-wrap" ref={marqueeInnerRef}>
                    <div className="marquee__inner" aria-hidden="true">
                        {repeatedMarqueeContent}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default FlowingMenu;
