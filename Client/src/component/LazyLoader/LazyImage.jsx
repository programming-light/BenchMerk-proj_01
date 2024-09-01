import React, { useState, useRef, useEffect } from 'react';

const LazyImage = ({ src, alt, className, callBackFunc }) => {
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
                threshold: 0.1,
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

    // Determine if the file is an SVG
    const isSvg = src.endsWith('.svg');

    return (
        <div className={`lazy-image-wrapper overflow-hidden ${!isLoaded ? 'blurry' : ''}`} ref={imageRef}>
            {isIntersecting && (
                isSvg ? (
                    <img
                        src={src}
                        alt={alt}
                        className={`bg-gray-200 ${className}`}
                        loading='lazy'
                        onLoad={() => setLoaded(true)}
                        style={{ opacity: isLoaded ? 1 : 0, transition: 'opacity 0.5s ease-in-out' }}
                        onClick={callBackFunc}
                    />
                ) : (
                    <picture>
                        <source srcSet={`${src}.webp`} type="image/webp" />
                        <img
                            src={src}
                            alt={alt}
                            loading='lazy'
                            className={`bg-gray-200 ${className}`}
                            onLoad={() => setLoaded(true)}
                            style={{ opacity: isLoaded ? 1 : 0, transition: 'opacity 0.5s ease-in-out' }}
                            onClick={callBackFunc}
                        />
                    </picture>
                )
            )}
        </div>
    );
};

export default LazyImage;
