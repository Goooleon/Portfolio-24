import React from 'react';
import AnimatedWrapper from './animated-wrapper';

type TextBlockProps = {
    textColor?: string; // new prop — Tailwind class or custom hex
    sectionSubtitle?: string;
    sectionTitle?: string;
    sectionDes?: React.ReactNode;
    moduleClassName?: string;
};

const VisualTextBlock: React.FC<TextBlockProps> = ({
    textColor = "title-color", // default
    sectionSubtitle,
    sectionTitle,
    sectionDes,
    moduleClassName = "mb-12",

}) => {
    return (
        <AnimatedWrapper
            as="section"
            className={`flex flex-col mb-28 md:mb-40 xl:mb-56 lg:w-9/12 w-full ${moduleClassName}`}
        >
            {sectionSubtitle && (
                <h3 className={`font-alegreya text-2xl font-bold mt-2 ${textColor}`}>{sectionSubtitle}</h3>
            )}
            {sectionTitle && (
                <h2 className={`font-alegreya text-4xl md:text-5xl font-bold mt-2 ${textColor}`}>
                    {sectionTitle}
                </h2>
            )}
            <div className="flex-none overflow-hidden mt-8">
                <div className={`flex-none overflow-hidden ${textColor}`}>
                    <div
                        className="w-[200px] h-[60px]"
                        style={{
                            // use the SVG as a mask
                            WebkitMaskImage: 'url(/curve-highlight.svg)',
                            maskImage: 'url(/curve-highlight.svg)',
                            WebkitMaskRepeat: 'no-repeat',
                            maskRepeat: 'no-repeat',
                            WebkitMaskSize: 'contain',
                            maskSize: 'contain',
                            WebkitMaskPosition: 'center',
                            maskPosition: 'center',
                            // paint the mask with the current text color
                            backgroundColor: 'currentColor',
                        }}
                        aria-hidden
                    />
                </div>
            </div>
            {sectionDes && <p className={`text-lg mt-6 whitespace-pre-line`}>{sectionDes}</p>}
        </AnimatedWrapper>
    );



};

export default VisualTextBlock;
