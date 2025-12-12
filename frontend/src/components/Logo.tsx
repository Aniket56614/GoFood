
import React from 'react';

const Logo = ({ className = "h-8 w-8" }: { className?: string }) => {
    return (
        <img
            src="/src/assets/logo.png"
            alt="GoFood Logo"
            className={className}
        />
    );
};

export default Logo;
