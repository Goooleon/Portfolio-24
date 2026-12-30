import React from 'react';
import Image from 'next/image';
import AnimatedWrapper from './animated-wrapper';

type ResponsiveImageProps = {
    imgSrc: string;
    imgSize: string;
    alt: string;
    containerClassName?: string;
};

const ResponsiveImage: React.FC<ResponsiveImageProps> = ({
    imgSrc,
    imgSize,
    alt,
    containerClassName = '',
}) => {
    // Construct an inline style object for the container div
    const containerStyle = {
        aspectRatio: imgSize ? `${100 / Number(imgSize)}` : '1',
    };

    return (
        <AnimatedWrapper
            style={containerStyle}
            className={`w-full relative rounded-lg md:rounded-2xl overflow-hidden ${containerClassName}`}
        >
            <Image
                src={imgSrc}
                alt={alt}
                fill
                quality={100}
                sizes="100vw"
                loading='lazy'
                className="object-cover"
                style={{ objectFit: 'cover' }}
            />
        </AnimatedWrapper>
    );
};

export default ResponsiveImage;
