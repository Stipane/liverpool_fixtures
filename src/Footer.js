import React from "react";

const Footer = () => {
    const year = new Date().getFullYear();
    return (
        <p>
            Copyright © Stipane Web Solutions {year}
        </p>
    );
}

export default Footer;
