import React, { useState, useRef, useEffect } from 'react';

const LazyImage = ({ src, alt, className, callBackFunc, style, ...otherProps }) => {
    const [isIntersecting, setIntersecting] = useState(false);
    const [isLoaded, setLoaded] = useState(false);
    const imageRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIntersecting(true);
                    observer.unobserve(imageRef.current);
                }
            },
            {
                rootMargin: '0px 0px 200px 0px',
                threshold: 0.1
            }
        );

        if (imageRef.current) {
            observer.observe(imageRef.current);
        }

        return () => {
            if (imageRef.current) {
                observer.unobserve(imageRef.current);
            }
        };
    }, []);

    return (
        <div className={`lazy-image-wrapper  overflow-hidden ${!isLoaded ? 'blurry' : ''}`} ref={imageRef}>
            {isIntersecting && (
                <img
                    src={src}
                    alt={'benchmark bconsbd - ' + alt}
                    className={`bg-gray-200 lazy-blur ${className}`}
                    style={{ filter: 'blur(10px)', transition: 'filter 0.3s ease-out', ...style }}
                    onClick={callBackFunc}
                    onLoad={(e) => { e.target.style.filter = 'none'; setLoaded(true) }}
                    {...otherProps}
                />
            )}
        </div>
    );
};

export default LazyImage;
