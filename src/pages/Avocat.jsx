import React from 'react';
import PageHero from '../components/PageHero';
import './Avocat.css';

const references = [
  {
    ref: 'Arrêt CCJA n°022/2020',
    date: '30 janvier 2020',
    desc: 'Conseil de la Société Nationale d\'Investissement (SNI) devant la Cour Commune de Justice et d\'Arbitrage de l\'OHADA.'
  },
  {
    ref: 'Arrêt CCJA n°152/2022',
    date: '3 novembre 2022',
    desc: 'Conseil de SAMOA COMPANY SARL devant la Cour Commune de Justice et d\'Arbitrage de l\'OHADA.'
  },
];

const competences = [
  'Droit des affaires et droit commercial',
  'Droit OHADA et arbitrage CCJA',
  'Contentieux judiciaire',
  'Conseil juridique aux entreprises',
  'Rédaction et analyse de contrats',
  'Accompagnement juridique des investissements',
];

export default function Avocat() {
  return (
    <main>
      <PageHero
        breadcrumb="Accueil / Notre Avocat"
        title="Maître Georges Fleurik ESSIMI ZIBI"
        subtitle="Avocat au Barreau du Cameroun"
      />

      <section className="section">
        <div className="container avocat-profile">
          <div className="avocat-photo-col">
            <div className="avocat-photo-box">
              <img src={require('../WhatsApp Image 2026-12-13 at 14.24.25.jpeg')} alt="Maître Georges Fleurik ESSIMI ZIBI" style={{width:'100%',height:'100%',objectFit:'cover',borderRadius:'8px'}} />
            </div>
            <div className="avocat-card-info">
              <div className="info-row">
                <span className="info-label">Titre</span>
                <span>Docteur (PhD) en Droit Public</span>
              </div>
              <div className="info-row">
                <span className="info-label">Barreau</span>
                <span>Barreau du Cameroun</span>
              </div>
              <div className="info-row">
                <span className="info-label">Localisation</span>
                <span>Avenue Jean-Paul II, Yaoundé</span>
              </div>
              <div className="info-row">
                <span className="info-label">Téléphone</span>
                <span>+237 677 961 012</span>
              </div>
              <div className="info-row">
                <span className="info-label">Spécialité</span>
                <span>Droit des Affaires & OHADA</span>
              </div>
            </div>
          </div>

          <div className="avocat-bio-col">
            <p className="section-eyebrow">Biographie</p>
            <h2 className="section-title">Portrait Professionnel</h2>
            <div className="gold-line" />

            <p>
              Maître Georges Fleurik ESSIMI ZIBI est un juriste et avocat camerounais dont le parcours
              associe activités académiques, recherche juridique et pratique professionnelle au sein
              du Cabinet ESSIMI-AVOCATS basé à Yaoundé.
            </p>

            <h3>Formation Académique</h3>
            <ul className="competences-list">
              <li><span className="material-icons" style={{fontSize:'14px',verticalAlign:'middle',marginRight:'6px'}}>chevron_right</span>Docteur (PhD) en droit public</li>
              <li><span className="material-icons" style={{fontSize:'14px',verticalAlign:'middle',marginRight:'6px'}}>chevron_right</span>Ancien étudiant chercheur à l'École doctorale de la Faculté des sciences juridiques et politiques de l'Université de Douala</li>
            </ul>

            <h3>Activités Académiques & Scientifiques</h3>
            <ul className="competences-list">
              <li><span className="material-icons" style={{fontSize:'14px',verticalAlign:'middle',marginRight:'6px'}}>chevron_right</span>Chef du département des sciences juridiques à l'établissement Oloume Timoléon</li>
              <li><span className="material-icons" style={{fontSize:'14px',verticalAlign:'middle',marginRight:'6px'}}>chevron_right</span>Publication scientifique : <em>« Les nouvelles sources du droit des marchés financiers »</em> — juin 2022</li>
            </ul>

            <h3>Domaines de Compétence</h3>
            <ul className="competences-list">
              {competences.map((c, i) => (
                <li key={i}><span className="material-icons" style={{fontSize:'14px',verticalAlign:'middle',marginRight:'6px'}}>chevron_right</span>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* RÉFÉRENCES */}
      <section className="section section-alt">
        <div className="container">
          <p className="section-eyebrow">Références documentées</p>
          <h2 className="section-title">Références Professionnelles</h2>
          <div className="gold-line" />
          <p className="refs-note">
            Les références ci-dessous sont issues de décisions judiciaires publiques. Elles attestent
            de l'expérience de Maître ESSIMI ZIBI devant les juridictions supranationales.
          </p>
          <div className="refs-grid">
            {references.map((r, i) => (
              <div className="ref-card" key={i}>
                <div className="ref-header">
                  <span className="ref-badge">CCJA</span>
                  <span className="ref-date">{r.date}</span>
                </div>
                <h4>{r.ref}</h4>
                <p>{r.desc}</p>
              </div>
            ))}
          </div>
          <p className="refs-disclaimer">
            * D'autres références peuvent être communiquées sur demande, sous réserve du respect
            du secret professionnel et de l'accord des clients concernés.
          </p>
        </div>
      </section>
    </main>
  );
}
