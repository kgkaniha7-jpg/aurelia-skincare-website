import aboutImage from '../assets/about-consultation.png';
function About() {
    return (
        <section className="about" id="about">

            <div className="about-image">
                <img
                    src={aboutImage}
                    alt="Dermatologist consulting with a patient"
                />
            </div>

            <div className="about-content">
                <p className="about-eyebrow">
                    GET TO KNOW AURELIA
                </p>

                <h2>
                    Skin health,
                    <span> thoughtfully cared for.</span>
                </h2>

                <p className="about-description">
                    At Aurelia, we believe healthy skin begins with understanding.
                    We bring together personalised care, dermatological expertise
                    and evidence-based treatments to help every individual feel
                    confident in their skin.
                </p>

                <a href="#treatments" className="about-btn">
                    Discover Our Approach →
                </a>
            </div>

        </section>
    );
}

export default About;