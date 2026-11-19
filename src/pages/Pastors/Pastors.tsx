// Programmer: Thapza
import React from 'react';
import {
  Award,
  Heart,
  Tv,
  Facebook,
  Instagram,
  Youtube,
  Users,
  ArrowRight,
  Compass
} from 'lucide-react';
import './Pastors.css';

const COMBINED_PASTORS_IMAGE =
  'https://res.cloudinary.com/dzqygyvhx/image/upload/v1773840001/1E6A1663.jpg_woaaoe.jpg';

const SENIOR_PASTORS_IMAGE =
  'https://res.cloudinary.com/dzqygyvhx/image/upload/q_auto,f_auto,w_1200,c_limit/v1786611340/WhatsApp_Image_2026-08-12_at_14.47.20_1_jlbtyx.jpg';

function Pastors() {
  return (
    <div className="pastor-page">
      {/* ==================== MASTHEAD ==================== */}
      <header className="pastor-masthead">
        <div className="pastor-shell">
          <h1 className="pastor-masthead__title">
            Our <span className="pastor-masthead__title-accent">Pastors</span>
          </h1>
          <p className="pastor-masthead__subtitle">
            Guided by legacy, walking in vision, and shepherding with unconditional love. Meet the voices behind the revival at NBCFC.
          </p>
        </div>
      </header>

      {/* ==================== SENIOR PASTORS ==================== */}
      <section className="pastor-group" aria-labelledby="senior-pastors">
        <div className="pastor-shell">
          <div className="pastor-group__head">
            <span className="pastor-group__icon" aria-hidden="true">
              <Users size={18} />
            </span>
            <h2 id="senior-pastors" className="pastor-group__title">Senior Pastors</h2>
          </div>

          <article className="pastor-profile">
            <div className="pastor-profile__media">
              <img
                src={SENIOR_PASTORS_IMAGE}
                alt="Ps Nicky & Ps Tyneal van der Westhuizen"
                className="pastor-profile__image"
                loading="eager"
              />
            </div>

            <div className="pastor-profile__body">
              <h3 className="pastor-profile__name">Ps Nicky &amp; Ps Tyneal van der Westhuizen</h3>

              <p className="pastor-profile__lead">
                As the Senior Pastors of NBCFC, Ps Nicky and Ps Tyneal provide dynamic, visionary leadership that guides our church community.
              </p>
              <p className="pastor-profile__copy">
                With a deep commitment to spiritual excellence, prophetic clarity, and pastoral care, they shepherd NBCFC with wisdom, compassion, and a passion for seeing every believer grow in their faith, encounter revival, and step boldly into their divine calling.
              </p>

              <ul className="pastor-features">
                <li className="pastor-feature">
                  <span className="pastor-feature__icon" aria-hidden="true">
                    <Compass size={18} />
                  </span>
                  <div className="pastor-feature__text">
                    <h4>Visionary Direction</h4>
                    <p>Guiding our faith community with prophetic depth, integrity, and grace.</p>
                  </div>
                </li>
                <li className="pastor-feature">
                  <span className="pastor-feature__icon" aria-hidden="true">
                    <Heart size={18} />
                  </span>
                  <div className="pastor-feature__text">
                    <h4>Discipleship &amp; Care</h4>
                    <p>Committed to training and equipping believers to live victoriously every day.</p>
                  </div>
                </li>
              </ul>
            </div>
          </article>
        </div>
      </section>

      {/* ==================== FOUNDERS ==================== */}
      <section className="pastor-group" aria-labelledby="founders">
        <div className="pastor-shell">
          <div className="pastor-group__head">
            <span className="pastor-group__icon pastor-group__icon--founders" aria-hidden="true">
              <Award size={18} />
            </span>
            <h2 id="founders" className="pastor-group__title">Founders</h2>
          </div>

          <article className="pastor-profile">
            <div className="pastor-profile__media">
              <img
                src={COMBINED_PASTORS_IMAGE}
                alt="Dr Nicky & Ps Lillian van der Westhuizen"
                className="pastor-profile__image"
                loading="lazy"
              />
            </div>

            <div className="pastor-profile__body">
              <h3 className="pastor-profile__name">Dr Nicky &amp; Ps Lillian van der Westhuizen</h3>

              <p className="pastor-profile__lead">
                With over 26 years of dedicated full-time ministry, Dr Nicky and Ps Lillian carry a profound mantle for teaching, healing, and global revival.
              </p>
              <p className="pastor-profile__copy">
                As the Founders of NBCFC, they have established a legacy marked by structural excellence, deep spiritual encounters, and the move of the Holy Spirit. Ps Lillian leads ’Heartbeat Woman’, championing women’s empowerment with profound spiritual insight and deep pastoral grace.
              </p>

              <div className="pastor-smi">
                <div className="pastor-smi__head">
                  <span className="pastor-smi__icon" aria-hidden="true">
                    <Tv size={20} />
                  </span>
                  <div>
                    <h4>Supernatural Ministries International</h4>
                    <p>Reaching millions globally via Mysmi.tv</p>
                  </div>
                </div>
                <a
                  href="https://mysmi.tv/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pastor-smi__btn"
                >
                  <span>Visit Mysmi Website</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              </div>

              <div className="pastor-socials">
                <div className="pastor-socials__col">
                  <h4>Follow Dr Nicky</h4>
                  <div className="pastor-socials__row">
                    <a href="https://www.facebook.com/psnicky/" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook size={18} aria-hidden="true" /></a>
                    <a href="https://www.instagram.com/nickyvanderwesthuizen_/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={18} aria-hidden="true" /></a>
                    <a href="https://www.youtube.com/@NickyvanderWesthuizen" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><Youtube size={18} aria-hidden="true" /></a>
                  </div>
                </div>
                <div className="pastor-socials__col">
                  <h4>Follow Ps Lillian</h4>
                  <div className="pastor-socials__row">
                    <a href="https://www.facebook.com/pslillian" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook size={18} aria-hidden="true" /></a>
                    <a href="https://www.instagram.com/lilly_gracewest/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={18} aria-hidden="true" /></a>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}

export default Pastors;
