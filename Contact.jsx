import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useState } from 'react';
function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        message: ''
    });
    const [isSubmitted, setIsSubmitted] = useState(false);
    const handleChange = (e) => {
        const { name, value } = e.target;

        setIsSubmitted(false);

        setFormData((prevData) => ({
            ...prevData,
            [name]: value
        }));
    };
    const handleSubmit = (e) => {
        e.preventDefault();

        console.log('Form submitted:', formData);
        setFormData({
            name: '',
            phone: '',
            email: '',
            message: ''
        });
        setIsSubmitted(true);
    };

    return (
        <section className="contact" id="contact">

            <div className="contact-info">
                <p className="contact-eyebrow">GET IN TOUCH</p>

                <h2>
                    Visit Us or
                    <span>Reach Out Anytime.</span>
                </h2>

                <p className="contact-description">
                    Have a question or ready to start your skin and hair journey?
                    We'd love to hear from you.
                </p>
                <div className="contact-details">

                    <div className="contact-detail">
                        <span className="contact-icon"><MapPin /></span>
                        <h3>Our Clinic</h3>
                        <p>
                            2nd Floor, Meridian Plaza,<br />
                            Kakkanad, Kochi – 682030
                        </p>
                    </div>

                    <div className="contact-detail">
                        <span className="contact-icon"><Phone /></span>
                        <h3>Call Us</h3>
                        <p>+91 98765 43210</p>
                    </div>

                    <div className="contact-detail">
                        <span className="contact-icon"><Mail /></span>
                        <h3>Email Us</h3>
                        <p>care@aureliaclinic.in</p>
                    </div>

                </div>
                <div className="contact-location-row">

                    <div className="contact-map">

                        <div className="map-roads">
                            <div className="road road-one"></div>
                            <div className="road road-two"></div>
                            <div className="road road-three"></div>
                            <div className="road road-four"></div>
                        </div>

                        <div className="map-pin">
                            <MapPin />
                        </div>

                        <div className="map-label">
                            <strong>Aurelia Clinic</strong>
                            <span>Kakkanad, Kochi</span>
                        </div>

                    </div>
                    <div className="clinic-hours">

                        <h3 className="clinic-hours-title">
                            <Clock />
                            Clinic Hours
                        </h3>

                        <div className="hours-list">
                            <p>Mon – Sat: 10:00 AM – 7:00 PM</p>
                            <p>Sunday: Closed</p>
                        </div>

                        <a
                            href="https://www.google.com/maps/search/?api=1&query=Kakkanad+Kochi"
                            target="_blank"
                            rel="noreferrer"
                            className="map-button"
                        >
                            View on Maps ↗
                        </a>

                    </div>

                </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>

                <div className="form-heading">
                    <h3>Send a Consultation Enquiry</h3>
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="name">Full Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Full Name"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="phone">Phone Number</label>
                        <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="Phone Number"
                            required
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email Address"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="message">Your Message</label>
                    <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows="5"
                        placeholder="Your Message (Optional)"
                    />
                </div>

                <button type="submit" className="submit-btn">
                    Book a Consultation →
                </button>
                {isSubmitted && (
                    <p className="success-message">
                        Thank you! Your consultation enquiry has been received.
                    </p>
                )}

            </form>

        </section>
    );
}

export default Contact;