import React, { useState } from 'react'
import navItems from "../data/NavItems.js"
import siteInfo from "../data/SiteInfo.js"
import "./Navbar.css"

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="navbar">
            <div className="navbar-container">
                {/* Logo */}
                <div className="logo">{ siteInfo.siteName }</div>

                {/* Hamburger Icon */}
                <div
                className={`hamburger ${isOpen ? "active" : ""}`}
                onClick={() => setIsOpen(!isOpen)}
                >
                <span></span>
                <span></span>
                <span></span>
                </div>

                {/* Menu */}
                <ul className={`nav-menu ${isOpen ? "open" : ""}`}>
                    {
                        navItems.map((item) => (
                            <li key={item.id}>
                                <a href={item.path}>{item.label}</a>
                            </li>
                        ))
                    }
                </ul>
            </div>
        </nav>
    )
}

export default Navbar
