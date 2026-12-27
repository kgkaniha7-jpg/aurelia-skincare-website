import {
    MapPin,
    Phone,
    Mail,
    Clock
} from 'lucide-react';
function Footer() {
    return (
        <footer className="footer">

            <div className="footer-content">

                {/* Brand section */}
                <div className="footer-brand">
                    <h2>Aurelia</h2>
                    <p className="footer-tagline">
                        DERMATOLOGY & SKIN CARE
                    </p>
                    <p className="footer-description">
                        Thoughtful dermatological care
                        for healthier skin and
                        confident living.
                    </p>
                </div>

                {/* Contact section */}
                <div className="footer-contact">
                    <h3>CONTACT INFORMATION</h3>

                    <div className="footer-contact-item">
                        <MapPin />
                        <p>
                            2nd Floor, Meridian Plaza,<br />
                            Kakkanad, Kochi – 682030
                        </p>
                    </div>

                    <div className="footer-contact-item">
                        <Phone />
                        <p>+91 98765 43210</p>
                    </div>

                    <div className="footer-contact-item">
                        <Mail />
                        <p>care@aureliaclinic.in</p>
                    </div>

                    <div className="footer-contact-item">
                        <Clock />
                        <p>Mon – Sat, 10 AM – 7 PM</p>
                    </div>
                </div>

                {/* Patient information */}
                <div className="footer-patient">
                    <h3>PATIENT INFORMATION</h3>

                    <a href="/privacy-policy">Privacy Statement</a>

                    <a href="/terms-and-conditions">Terms & Conditions</a>

                    <a href="/cancellation-policy">
                        Cancellation & Rescheduling Policy
                    </a>
                </div>

                {/* Social media */}
                <div className="footer-social">
                    <h3>CONNECT WITH US</h3>

                    <div className="social-icons">
                        <a
                            href="https://www.instagram.com/"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Instagram"
                            className="instagram-icon"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                width="23"
                                height="23"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <rect x="3" y="3" width="18" height="18" rx="5" />
                                <circle cx="12" cy="12" r="4" />
                                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
                            </svg>
                        </a>

                        <a
                            href="https://www.facebook.com/"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Facebook"
                            className="facebook-icon"
                        >
                            f
                        </a>
                    </div>
                </div>

            </div>

            {/* Copyright */}
            <div className="footer-bottom">
                <p>
                    © 2026 Aurelia Dermatology & Skin Care.
                    All rights reserved.
                </p>
            </div>

        </footer>
    );
}

export default Footer;