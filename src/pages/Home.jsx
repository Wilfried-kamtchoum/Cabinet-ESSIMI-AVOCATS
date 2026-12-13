import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const services = [
  { icon: 'balance', title: 'Conseil Juridique', desc: 'Accompagnement personnalisé pour particuliers et entreprises dans toutes vos démarches juridiques.' },
  { icon: 'account_balance', title: 'Droit OHADA', desc: 'Expertise reconnue devant la CCJA et dans l\'application du droit uniforme des affaires en Afrique.' },
  { icon: 'handshake', title: 'Arbitrage', desc: 'Résolution amiable et arbitrale des litiges commerciaux, nationaux et internationaux.' },
  { icon: 'business_center', title: 'Droit des Affaires', desc: 'Création de sociétés, contrats, restructuration et accompagnement juridique des entreprises.' },
  { icon: 'gavel', title: 'Contentieux', desc: 'Représentation et défense de vos intérêts devant toutes les juridictions camerounaises.' },
  { icon: 'edit_document', title: 'Rédaction Juridique', desc: 'Rédaction et analyse de contrats, actes juridiques et documents légaux complexes.' },
];

const values = [
  { title: 'Confiance', desc: 'Une relation fondée sur la transparence et la discrétion absolue.' },
  { title: 'Rigueur', desc: 'Une analyse précise et méthodique de chaque dossier.' },
  { title: 'Disponibilité', desc: 'Un accompagnement réactif à chaque étape de votre affaire.' },
  { title: 'Excellence', desc: 'Un engagement constant vers les meilleurs résultats pour nos clients.' },
];

export default function Home() {
  return (
    <main>
      {/* HERO */}
      <section className="hero">
        <div className="hero-overlay" />
        <div className="hero-content container">
          <p className="hero-eyebrow">Cabinet d'Avocats — Yaoundé, Cameroun</p>
          <h1>L'Excellence Juridique<br />à Votre Service</h1>
          <div className="hero-line" />
          <p className="hero-desc">
            Maître Georges Fleurik ESSIMI ZIBI et son cabinet vous accompagnent avec rigueur,
            expertise et confidentialité dans toutes vos affaires juridiques.
          </p>
          <div className="hero-actions">
            <Link to="/contact?type=rdv" className="btn-primary">Prendre Rendez-vous</Link>
            <Link to="/services" className="btn-outline">Nos Services</Link>
          </div>
        </div>
        <div className="hero-scroll">
          <span className="material-icons">expand_more</span>
        </div>
      </section>

      {/* INTRO BAND */}
      <section className="intro-band">
        <div className="container">
          <p>
            <strong>Cabinet ESSIMI-AVOCATS</strong> — Expertise en droit des affaires, droit OHADA et contentieux judiciaire.
            Références devant la <strong>CCJA</strong> et les juridictions camerounaises.
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section">
        <div className="container">
          <p className="section-eyebrow">Ce que nous faisons</p>
          <h2 className="section-title">Nos Domaines de Compétence</h2>
          <div className="gold-line" />
          <div className="services-grid">
            {services.map((s, i) => (
              <div className="service-card" key={i}>
                <div className="service-icon"><span className="material-icons">{s.icon}</span></div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="section-cta">
            <Link to="/services" className="btn-primary">Voir tous nos services</Link>
          </div>
        </div>
      </section>

      {/* AVOCAT HIGHLIGHT */}
      <section className="section section-alt avocat-highlight">
        <div className="container avocat-grid">
          <div className="avocat-img-placeholder">
            <img src={require('../WhatsApp Image 2026-12-13 at 14.24.25.jpeg')} alt="Maître Georges Fleurik ESSIMI ZIBI" style={{width:'100%',height:'100%',objectFit:'cover',borderRadius:'8px'}} />
          </div>
          <div className="avocat-text">
            <p className="section-eyebrow">Notre Avocat</p>
            <h2 className="section-title">Maître Georges Fleurik<br />ESSIMI ZIBI</h2>
            <div className="gold-line" />
            <p>
              Avocat inscrit au Barreau du Cameroun, Maître ESSIMI ZIBI est reconnu pour son expertise
              en droit des affaires et en droit OHADA. Il a notamment représenté la Société Nationale
              d'Investissement (SNI) et SAMOA COMPANY SARL devant la Cour Commune de Justice et
              d'Arbitrage (CCJA).
            </p>
            <Link to="/notre-avocat" className="btn-primary" style={{ marginTop: '24px' }}>
              En savoir plus
            </Link>
          </div>
        </div>
      </section>

      {/* VALEURS */}
      <section className="section values-section">
        <div className="container">
          <p className="section-eyebrow">Notre engagement</p>
          <h2 className="section-title">Nos Valeurs</h2>
          <div className="gold-line" />
          <div className="values-grid">
            {values.map((v, i) => (
              <div className="value-card" key={i}>
                <div className="value-number">0{i + 1}</div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="cta-section">
        <div className="container">
          <h2>Besoin d'un Conseil Juridique ?</h2>
          <p>Contactez le Cabinet ESSIMI-AVOCATS pour un premier entretien.</p>
          <div className="cta-actions">
            <Link to="/contact?type=rdv" className="btn-primary">Prendre Rendez-vous</Link>
            <a href="https://wa.me/237677961012" target="_blank" rel="noreferrer" className="btn-whatsapp">
              <span className="material-icons" style={{fontSize:'18px',verticalAlign:'middle',marginRight:'6px'}}>chat</span>WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
