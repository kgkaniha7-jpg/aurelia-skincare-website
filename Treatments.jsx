import acneImage from '../assets/acne-care.png';
import skinRejuvenationImage from '../assets/skin-rejuvenation.png';
import hairScalpImage from '../assets/hair-scalp-care.png';
function Treatments() {
    return (
        <section className="treatments" id="treatments">
            <div className="treatments-heading">
                <p className="treatments-eyebrow">
                    WHAT WE OFFER
                </p>

                <h2>
                    Care designed around
                    <span> your skin.</span>
                </h2>

                <p className="treatments-description">
                    Thoughtful treatments backed by dermatological expertise,
                    designed to support your skin and hair health.
                </p>
            </div>
            <div className="treatments-grid">
                <div className="treatment-card">
                    <div className="treatment-image">
                        <img src={acneImage} alt="Woman with medium-brown skin representing acne and scar care" />
                    </div>

                    <div className="treatment-content">
                        <h3>Acne & Scar Care</h3>

                        <p>
                            Personalised care to manage acne,
                            reduce the appearance of scars and
                            support healthier-looking skin.
                        </p>
                        <span className="treatment-icon">🍃</span>
                    </div>
                </div>
                <div className="treatment-card">
                    <div className="treatment-image">
                        <img src={skinRejuvenationImage} alt="Woman with medium-brown skin representing skin rejuvenation" />
                    </div>

                    <div className="treatment-content">
                        <h3>Skin Rejuvenation</h3>

                        <p>
                            Refresh and revitalise your skin with
                            personalised treatments focused on
                            texture, tone and natural radiance.
                        </p>
                        <span className="treatment-icon">✨</span>
                    </div>
                </div>
                <div className="treatment-card">
                    <div className="treatment-image">
                        <img src={hairScalpImage} alt="Woman with long, glossy, centre-parted hair" />
                    </div>

                    <div className="treatment-content">
                        <h3>Hair & Scalp Care</h3>

                        <p>
                            Personalised solutions to support scalp
                            health, strengthen hair and improve
                            overall hair vitality.
                        </p>
                        <span className="treatment-icon">🌿</span>
                    </div>
                </div>

            </div>

        </section>
    );
}

export default Treatments;