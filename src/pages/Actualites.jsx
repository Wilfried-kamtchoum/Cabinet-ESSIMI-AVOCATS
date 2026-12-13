import React, { useState } from 'react';
import PageHero from '../components/PageHero';
import './Actualites.css';

const articles = [
  {
    id: 1,
    category: 'Droit OHADA',
    title: 'Les sûretés mobilières dans l\'Acte Uniforme OHADA révisé',
    excerpt: 'L\'Acte Uniforme portant organisation des sûretés a été profondément révisé pour moderniser le cadre juridique des garanties mobilières dans l\'espace OHADA...',
    author: 'Cabinet ESSIMI-AVOCATS',
    date: '15 janvier 2025',
    readTime: '5 min',
  },
  {
    id: 2,
    category: 'Droit des Affaires',
    title: 'La responsabilité du dirigeant social en droit camerounais',
    excerpt: 'Le dirigeant social engage sa responsabilité civile, pénale et fiscale dans l\'exercice de ses fonctions. Un point sur les régimes applicables au Cameroun...',
    author: 'Cabinet ESSIMI-AVOCATS',
    date: '8 janvier 2025',
    readTime: '7 min',
  },
  {
    id: 3,
    category: 'Arbitrage',
    title: 'L\'arbitrage CCJA : procédure et avantages pour les entreprises',
    excerpt: 'La Cour Commune de Justice et d\'Arbitrage offre un cadre institutionnel pour la résolution des litiges commerciaux dans l\'espace OHADA. Présentation de la procédure...',
    author: 'Cabinet ESSIMI-AVOCATS',
    date: '2 janvier 2025',
    readTime: '6 min',
  },
  {
    id: 4,
    category: 'Actualité Juridique',
    title: 'Réforme du code de procédure civile camerounais : ce qui change',
    excerpt: 'Les récentes évolutions législatives en matière de procédure civile au Cameroun apportent des modifications importantes pour les praticiens du droit...',
    author: 'Cabinet ESSIMI-AVOCATS',
    date: '20 décembre 2024',
    readTime: '4 min',
  },
];

const categories = ['Tous', 'Droit OHADA', 'Droit des Affaires', 'Arbitrage', 'Actualité Juridique'];

export default function Actualites() {
  const [filter, setFilter] = useState('Tous');
  const [selected, setSelected] = useState(null);

  const filtered = filter === 'Tous' ? articles : articles.filter(a => a.category === filter);

  if (selected) {
    const art = articles.find(a => a.id === selected);
    return (
      <main>
        <PageHero breadcrumb={`Accueil / Actualités / ${art.category}`} title={art.title} />
        <section className="section">
          <div className="container article-full">
            <button className="back-btn" onClick={() => setSelected(null)}>← Retour aux actualités</button>
            <div className="article-meta-full">
              <span className="art-cat">{art.category}</span>
              <span>{art.date}</span>
              <span>{art.readTime} de lecture</span>
            </div>
            <div className="article-body">
              <p>{art.excerpt}</p>
              <p className="article-placeholder">
                [Contenu complet de l'article à rédiger par le cabinet. Cette rubrique est destinée
                à accueillir des articles hebdomadaires rédigés par les membres du Cabinet ESSIMI-AVOCATS
                sur des thèmes juridiques d'actualité.]
              </p>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main>
      <PageHero
        breadcrumb="Accueil / Actualités"
        title="Actualités Juridiques"
        subtitle="Articles, publications et informations sur le droit camerounais et OHADA."
      />

      <section className="section">
        <div className="container">
          <div className="actu-filters">
            {categories.map(c => (
              <button
                key={c}
                className={`filter-btn ${filter === c ? 'active' : ''}`}
                onClick={() => setFilter(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="articles-grid">
            {filtered.map(art => (
              <article className="article-card" key={art.id} onClick={() => setSelected(art.id)}>
                <div className="article-img-placeholder">
                  <span>{art.category}</span>
                </div>
                <div className="article-body-card">
                  <div className="article-meta">
                    <span className="art-cat">{art.category}</span>
                    <span className="art-date">{art.date}</span>
                  </div>
                  <h3>{art.title}</h3>
                  <p>{art.excerpt}</p>
                  <div className="article-footer">
                    <span>{art.author}</span>
                    <span className="read-more">Lire la suite →</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="newsletter-box">
            <h3>Abonnez-vous à notre newsletter juridique</h3>
            <p>Recevez nos articles hebdomadaires directement dans votre boîte mail.</p>
            <div className="newsletter-form">
              <input type="email" placeholder="Votre adresse email" />
              <button className="btn-primary">S'abonner</button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
