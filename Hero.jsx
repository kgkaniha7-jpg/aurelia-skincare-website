import heroImg from '../assets/hero-skin.png';
function Hero() {
    return (
        <section className="hero" id="home">

            <div className="hero-content">

                <p className="eyebrow">
                    EXPERT DERMATOLOGY CARE
                </p>

                <h1>
                    Healthier Skin,
                    <span>Confident You.</span>
                </h1>

                <p className="hero-description">
                    Personalised, evidence-based skin and hair care
                    solutions for healthy, radiant and lasting results.
                </p>

                <div className="hero-buttons">
                    <a href="#contact" className="primary-btn">
                        Book a Consultation →
                    </a>

                    <a href="#treatments" className="secondary-btn">
                        Explore Treatments
                    </a>
                </div>
                <div className="hero-trust">

                    <div className="trust-item">
                        <span>✧</span>
                        <p>Expert dermatology care</p>
                    </div>
                    <div className="trust-item">
                        <span>♡</span>
                        <p>Personalised care plans</p>
                    </div>
                    <div className="trust-item">
                        <span>✿</span>
                        <p>Evidence-based solutions</p>
                    </div>
                </div>

            </div>

            <div className="hero-image">
                <img src={heroImg} alt="Radiant skincare portrait" />
            </div>

        </section>
    );
}
export default Hero;