import React from 'react';
import Image from 'next/image';
import AnimatedWrapper from './animated-wrapper';

type RichCardProps = {
    tag?: string;
    title: string;
    des?: React.ReactNode;
    imgSrc?: string;
    imgAlt?: string;
    titleClassName?: string;
    containerClassName?: string;
    tagClassName?: string;
    desClassName?: string;
    sideImageOnTablet?: boolean; // Image beside the text while cards are stacked on tablets
};

const RichCard: React.FC<RichCardProps> = ({
    title,
    tag,
    des,
    imgSrc,
    imgAlt,
    titleClassName = "font-bold text-lg text-neutral-950 dark:text-white",
    containerClassName = "bg-white dark:bg-neutral-900",
    tagClassName = "bg-neutral-200 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-200",
    desClassName = '',
    sideImageOnTablet = false,
}) => {
    return (
        <AnimatedWrapper
            className={`flex flex-col ${sideImageOnTablet ? 'md:max-lg:flex-row md:max-lg:items-center' : ''} h-full rounded-2xl overflow-hidden ${containerClassName}`}
        >
            <div className={`w-full relative overflow-hidden ${sideImageOnTablet ? 'md:max-lg:w-1/2 md:max-lg:shrink-0' : ''}`}>
                {imgSrc && (
                    <div className="image-container relative w-full h-72">
                        <Image
                            src={imgSrc}
                            alt={imgAlt || 'Rich Card Image'}
                            fill
                            className="object-cover"
                            style={{ objectFit: 'cover' }}
                        />
                    </div>
                )}
            </div>
            <div className="p-6">
                {tag && <div className={`text-xs font-semibold px-4 py-2 mb-6 rounded-md w-fit ${tagClassName}`}>{tag}</div>}
                <h3 className={titleClassName}>{title}</h3>
                <p className={`mt-2 ${desClassName}`}>{des}</p>
            </div>
        </AnimatedWrapper>
    );
};

export default RichCard;
