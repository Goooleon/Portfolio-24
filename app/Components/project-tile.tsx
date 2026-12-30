import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import AnimatedWrapper from './animated-wrapper';
import AnimatedOverlay from './animated-overlay';

type ProjectTileProps = {
    imgSrc: string;
    imgSize: string;
    alt: string;
    link?: string;
    tag?: string;
    isLinkActive?: boolean;
    animationSrc?: string; // Animation that replaces the still image once the page has loaded
    overlayText?: string; // Optional text for the overlay
};

const ProjectTile: React.FC<ProjectTileProps> = ({
    imgSrc,
    imgSize,
    alt,
    link = '#',
    tag = "🔒 Design",
    isLinkActive = true,
    animationSrc,
    overlayText = "View More", // Default overlay text
}) => {
    const containerStyle = {
        aspectRatio: imgSize ? `${100 / Number(imgSize)}` : '1',
    };

    const isPrimaryImage = imgSrc === '/bing-video-evolution-waves-cover.png';
    const imageSizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw';

    return (
        <AnimatedWrapper style={containerStyle} className="relative w-full overflow-hidden">
            {isLinkActive ? (
                <Link href={link} className="relative block h-full w-full">
                    <div className="absolute inset-0 z-10 flex px-6 md:px-10 lg:px-4 xl:px-10 items-center justify-center bg-black/75 opacity-0 hover:opacity-100 transition-opacity duration-300 ease-in-out">
                        <p className="font-alegreya text-white text-2xl lg:text-base lg:leading-tight xl:text-2xl xl:leading-8 font-medium text-center">{overlayText}</p>
                        <div className="z-10 absolute top-2 right-2 rounded-full bg-white/15 border border-solid border-white/25">
                            <p className="text-white px-4 py-2 text-sm">{tag}</p>
                        </div>
                    </div>
                    <Image
                        src={imgSrc}
                        alt={alt}
                        fill
                        preload={isPrimaryImage}
                        fetchPriority={isPrimaryImage ? 'high' : 'auto'}
                        quality={100}
                        sizes={imageSizes}
                        loading={isPrimaryImage ? 'eager' : 'lazy'}
                        className="transition duration-300 ease-out object-cover"
                        style={{ objectFit: 'cover' }}
                    />
                </Link>
            ) : (
                <div className="relative h-full w-full">
                    <Image
                        src={imgSrc}
                        alt={alt}
                        fill
                        preload={isPrimaryImage}
                        fetchPriority={isPrimaryImage ? 'high' : 'auto'}
                        quality={100}
                        sizes={imageSizes}
                        loading={isPrimaryImage ? 'eager' : 'lazy'}
                        className="transition duration-300 ease-out object-cover"
                        style={{ objectFit: 'cover' }}
                    />
                    {animationSrc && <AnimatedOverlay src={animationSrc} />}
                </div>
            )}
        </AnimatedWrapper>
    );
};

export default ProjectTile;
