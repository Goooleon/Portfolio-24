import React from 'react';
import AnimatedWrapper from './animated-wrapper';

type TextBlockProps = {
  sectionSubtitle?: string;
  sectionTitle?: string;
  sectionDes?: React.ReactNode;
  moduleClassName?: string;
};

const TextBlock: React.FC<TextBlockProps> = ({
  sectionSubtitle,
  sectionTitle,
  sectionDes,
  moduleClassName = "mb-12",
}) => {
  return (
    <AnimatedWrapper
      as="section"
      className={`flex flex-col lg:w-9/12 w-full ${moduleClassName}`}
    >
      {sectionSubtitle && (
        <h3 className="uppercase opacity-60 tracking-wider font-medium">
          {sectionSubtitle}
        </h3>
      )}
      {sectionTitle && (
        <h2 className="text-2xl font-bold mt-2 title-color">
          {sectionTitle}
        </h2>
      )}
      {sectionDes && (
        <p className="text-lg mt-6 whitespace-pre-line">{sectionDes}</p>
      )}
    </AnimatedWrapper>
  );
};

export default TextBlock;
