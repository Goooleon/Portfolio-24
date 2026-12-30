import React from 'react';

type MyButtonProps = {
    label: string;
    href: string;
};

const MyButton: React.FC<MyButtonProps> = ({ label, href }) => {
    return (
        <a
            href={href}
            className="inline-block px-4 py-2 rounded-full font-medium bg-neutral-200 dark:bg-neutral-800 hover:bg-neutral-300 dark:hover:bg-neutral-700 hover:text-black dark:hover:text-white"
        >
            {label}
        </a>
    );
};

export default MyButton;
