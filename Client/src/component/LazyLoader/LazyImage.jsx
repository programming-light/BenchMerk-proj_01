import React, { useState, useRef, useEffect } from 'react';

const LazyImage = ({ src, alt, className, callBackFunc, style }) => {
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
                    alt={alt}
                    className={`bg-gray-200 ${className}`}
                    onLoad={() => setLoaded(true)}
                    style={{ opacity: isLoaded ? 1 : 0, ...style }}
                    onClick={callBackFunc}
                />
            )}
        </div>
    );
};

export default LazyImage;
