import { useState } from 'react';
function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    return (
        <header className="navbar">
            <div className="logo">
                <h2>Aurelia</h2>
                <span>DERMATOLOGY & SKIN CARE</span>
            </div>
            <nav className={isMenuOpen ? 'nav-links open' : 'nav-links'}>
                <a href="#home" onClick={() => setIsMenuOpen(false)}>Home</a>
                <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
                <a href="#treatments" onClick={() => setIsMenuOpen(false)}>Treatments</a>
                <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
                <a
                    href="#contact"
                    className="mobile-book-btn"
                    onClick={() => setIsMenuOpen(false)}
                >
                    Book Consultation
                </a>
            </nav>
            <button
                className="menu-toggle"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
                {isMenuOpen ? '✕' : '☰'}
            </button>
            <a href="#contact" className="book-btn">
                Book Consultation
            </a>

        </header>
    );
}
export default Navbar;

