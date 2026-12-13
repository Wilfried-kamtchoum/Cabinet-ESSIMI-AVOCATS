import React, { useState } from 'react';
import PageHero from '../components/PageHero';
import './Services.css';

const services = [
  {
    icon: 'business_center',
    title: 'Conseil Juridique',
    desc: 'Accompagnement personnalisé pour particuliers et entreprises dans toutes vos démarches juridiques. Analyse de situations, rédaction d\'avis juridiques et orientation stratégique.',
    items: ['Avis et consultations juridiques', 'Analyse de risques juridiques', 'Accompagnement préventif', 'Veille juridique et réglementaire'],
  },
  {
    icon: 'balance',
    title: 'Contentieux & Représentation',
    desc: 'Défense et représentation de vos intérêts devant toutes les juridictions camerounaises, de la première instance aux juridictions supérieures.',
    items: ['Représentation devant les tribunaux', 'Procédures civiles et commerciales', 'Voies d\'exécution', 'Procédures d\'urgence'],
  },
  {
    icon: 'domain',
    title: 'Droit des Affaires',
    desc: 'Accompagnement juridique complet des entreprises, de leur création à leur développement, en passant par les opérations de restructuration.',
    items: ['Création et structuration de sociétés', 'Rédaction de contrats commerciaux', 'Fusions et acquisitions', 'Gouvernance d\'entreprise'],
  },
  {
    icon: 'public',
    title: 'Droit OHADA',
    desc: 'Expertise reconnue dans l\'application du droit uniforme des affaires en Afrique, avec des références devant la CCJA.',
    items: ['Actes uniformes OHADA', 'Procédures collectives', 'Sûretés et garanties', 'Droit des sociétés OHADA'],
  },
  {
    icon: 'handshake',
    title: 'Arbitrage',
    desc: 'Résolution amiable et arbitrale des litiges commerciaux, nationaux et internationaux, pour des solutions rapides et confidentielles.',
    items: ['Arbitrage commercial', 'Médiation et conciliation', 'Rédaction de clauses compromissoires', 'Exécution des sentences arbitrales'],
  },
  {
    icon: 'edit_document',
    title: 'Rédaction Juridique',
    desc: 'Rédaction et analyse de tous types de documents juridiques, contrats et actes légaux, avec une attention particulière à la sécurité juridique.',
    items: ['Contrats commerciaux et civils', 'Statuts et pactes d\'actionnaires', 'Protocoles d\'accord', 'Analyse et audit de contrats'],
  },
];

export default function Services() {
  const [active, setActive] = useState(null);

  return (
    <main>
      <PageHero
        breadcrumb="Accueil / Services"
        title="Nos Services Juridiques"
        subtitle="Des prestations juridiques adaptées à vos besoins, délivrées avec rigueur et professionnalisme."
      />

      <section className="section">
        <div className="container">
          <p className="section-eyebrow">Ce que nous proposons</p>
          <h2 className="section-title">Domaines d'Intervention</h2>
          <div className="gold-line" />
          <p className="services-note">
            Les domaines ci-dessous représentent les principales catégories de services du cabinet.
            Pour toute question spécifique, n'hésitez pas à nous contacter.
          </p>

          <div className="services-detail-grid">
            {services.map((s, i) => (
              <div
                className={`service-detail-card ${active === i ? 'expanded' : ''}`}
                key={i}
                onClick={() => setActive(active === i ? null : i)}
              >
                <div className="sdc-header">
                  <div className="sdc-icon"><span className="material-icons">{s.icon}</span></div>
                  <div className="sdc-title-wrap">
                    <h3>{s.title}</h3>
                    <p className="sdc-desc">{s.desc}</p>
                  </div>
                  <span className="sdc-toggle">{active === i ? '−' : '+'}</span>
                </div>
                {active === i && (
                  <ul className="sdc-items">
                    {s.items.map((item, j) => (
                      <li key={j}><span className="material-icons" style={{fontSize:'14px',verticalAlign:'middle',marginRight:'6px'}}>chevron_right</span>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="services-cta-band">
        <div className="container">
          <h2>Votre situation ne correspond à aucune catégorie ?</h2>
          <p>Contactez-nous. Nous étudierons votre dossier et vous orienterons vers la meilleure solution.</p>
          <a href="/contact?type=rdv" className="btn-primary">Prendre Rendez-vous</a>
        </div>
      </section>
    </main>
  );
}
