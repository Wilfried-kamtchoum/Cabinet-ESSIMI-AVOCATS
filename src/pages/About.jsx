import React from 'react';
import PageHero from '../components/PageHero';
import './About.css';

const values = [
  { title: 'Confiance', desc: 'Chaque dossier est traité avec la plus grande discrétion et transparence.' },
  { title: 'Professionnalisme', desc: 'Une approche rigoureuse et méthodique au service de vos intérêts.' },
  { title: 'Confidentialité', desc: 'Le secret professionnel est un pilier fondamental de notre pratique.' },
  { title: 'Rigueur Juridique', desc: 'Une analyse précise du droit applicable à chaque situation.' },
  { title: 'Expérience', desc: 'Des références solides devant les juridictions nationales et internationales.' },
  { title: 'Disponibilité', desc: 'Un accompagnement réactif et personnalisé à chaque étape.' },
];

export default function About() {
  return (
    <main>
      <PageHero
        breadcrumb="Accueil / À Propos"
        title="À Propos du Cabinet"
        subtitle="Un cabinet d'avocats fondé sur l'excellence, la rigueur et l'engagement envers ses clients."
      />

      {/* PRÉSENTATION */}
      <section className="section">
        <div className="container about-intro">
          <div className="about-text">
            <p className="section-eyebrow">Notre Histoire</p>
            <h2 className="section-title">Le Cabinet ESSIMI-AVOCATS</h2>
            <div className="gold-line" />
            <p>
              Le Cabinet ESSIMI-AVOCATS est un cabinet d'avocats basé à Yaoundé, au Cameroun,
              fondé et dirigé par Maître Georges Fleurik ESSIMI ZIBI, avocat inscrit au Barreau
              du Cameroun.
            </p>
            <p>
              Le cabinet s'est forgé une réputation solide dans le domaine du droit des affaires
              et du droit OHADA, avec des références documentées devant la Cour Commune de Justice
              et d'Arbitrage (CCJA), juridiction supranationale de l'espace OHADA.
            </p>
            <p>
              <em>[Informations complémentaires sur l'historique du cabinet à compléter par le cabinet.]</em>
            </p>
          </div>
          <div className="about-quote">
            <blockquote>
              "Le droit est la plus puissante des écoles de l'imagination. Jamais poète n'a interprété
              la nature aussi librement qu'un juriste la réalité."
            </blockquote>
            <cite>— Jean Giraudoux</cite>
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="section section-alt">
        <div className="container">
          <div className="mv-grid">
            <div className="mv-card">
              <div className="mv-icon"><span className="material-icons">my_location</span></div>
              <h3>Notre Mission</h3>
              <p>
                Offrir à nos clients — particuliers, entreprises et institutions — un accompagnement
                juridique de haute qualité, fondé sur une analyse rigoureuse du droit et une défense
                déterminée de leurs intérêts.
              </p>
            </div>
            <div className="mv-card">
              <div className="mv-icon"><span className="material-icons">visibility</span></div>
              <h3>Notre Vision</h3>
              <p>
                Être reconnu comme un cabinet de référence en droit des affaires et en droit OHADA
                au Cameroun et dans l'espace OHADA, en alliant expertise juridique, innovation et
                proximité avec nos clients.
              </p>
            </div>
            <div className="mv-card">
              <div className="mv-icon"><span className="material-icons">handshake</span></div>
              <h3>Notre Engagement</h3>
              <p>
                Chaque client bénéficie d'une attention personnalisée. Nous nous engageons à traiter
                chaque dossier avec le même niveau d'exigence, quelle que soit sa nature ou sa complexité.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VALEURS */}
      <section className="section">
        <div className="container">
          <p className="section-eyebrow">Ce qui nous guide</p>
          <h2 className="section-title">Nos Valeurs Professionnelles</h2>
          <div className="gold-line" />
          <div className="values-about-grid">
            {values.map((v, i) => (
              <div className="value-about-card" key={i}>
                <div className="value-about-bar" />
                <h4>{v.title}</h4>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
