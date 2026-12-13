import React, { useState } from 'react';
import PageHero from '../components/PageHero';
import './RendezVous.css';

const motifs = [
  'Conseil juridique',
  'Droit des affaires',
  'Droit OHADA',
  'Arbitrage',
  'Contentieux',
  'Rédaction de contrats',
  'Autre',
];

const creneaux = ['08h00', '09h00', '10h00', '11h00', '14h00', '15h00', '16h00', '17h00'];

export default function RendezVous() {
  const [form, setForm] = useState({ nom: '', email: '', telephone: '', motif: '', date: '', creneau: '', message: '' });
  const [sent, setSent] = useState(false);

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = e => {
    e.preventDefault();
    setSent(true);
  };

  if (sent) return (
    <main>
      <PageHero breadcrumb="Accueil / Rendez-vous" title="Demande Envoyée" />
      <section className="section">
        <div className="container rdv-success">
          <div className="rdv-success-icon">✓</div>
          <h2>Votre demande a été envoyée !</h2>
          <p>Maître ESSIMI ZIBI vous contactera dans les plus brefs délais pour confirmer votre rendez-vous.</p>
          <div className="rdv-success-info">
            <div><span>Nom</span><strong>{form.nom}</strong></div>
            <div><span>Date souhaitée</span><strong>{form.date}</strong></div>
            <div><span>Créneau</span><strong>{form.creneau}</strong></div>
            <div><span>Motif</span><strong>{form.motif}</strong></div>
          </div>
          <button className="btn-primary" onClick={() => setSent(false)}>Nouvelle demande</button>
        </div>
      </section>
    </main>
  );

  return (
    <main>
      <PageHero
        breadcrumb="Accueil / Rendez-vous"
        title="Prendre Rendez-vous"
        subtitle="Réservez une consultation avec Maître Georges Fleurik ESSIMI ZIBI."
      />

      <section className="section">
        <div className="container rdv-layout">

          {/* SIDEBAR */}
          <div className="rdv-sidebar">
            <div className="rdv-contact-card">
              <div className="rdv-avatar">GFE</div>
              <h3>Maître ESSIMI ZIBI</h3>
              <p>Avocat — Docteur en Droit Public</p>
              <div className="rdv-divider" />
              <div className="rdv-info-item">
                <span className="material-icons">phone</span>
                <a href="tel:+237677961012">+237 677 961 012</a>
              </div>
              <div className="rdv-info-item">
                <span className="material-icons">location_on</span>
                <span>Avenue Jean-Paul II, Yaoundé</span>
              </div>
              <div className="rdv-info-item">
                <span className="material-icons">access_time</span>
                <span>Lun – Ven : 08h00 – 18h00</span>
              </div>
              <a href="https://wa.me/237677961012" target="_blank" rel="noreferrer" className="rdv-whatsapp">
                <span className="material-icons">chat</span>WhatsApp
              </a>
            </div>

            <div className="rdv-note">
              <span className="material-icons">info</span>
              <p>Votre demande sera confirmée par téléphone ou WhatsApp dans un délai de 24h.</p>
            </div>
          </div>

          {/* FORMULAIRE */}
          <div className="rdv-form-col">
            <form onSubmit={submit} className="rdv-form">

              <div className="rdv-section-label">Vos coordonnées</div>
              <div className="rdv-row">
                <div className="rdv-group">
                  <label>Nom complet *</label>
                  <input name="nom" value={form.nom} onChange={handle} required placeholder="Votre nom complet" />
                </div>
                <div className="rdv-group">
                  <label>Téléphone *</label>
                  <input name="telephone" value={form.telephone} onChange={handle} required placeholder="+237 6XX XXX XXX" />
                </div>
              </div>
              <div className="rdv-group">
                <label>Email *</label>
                <input name="email" type="email" value={form.email} onChange={handle} required placeholder="votre@email.com" />
              </div>

              <div className="rdv-section-label">Votre rendez-vous</div>
              <div className="rdv-row">
                <div className="rdv-group">
                  <label>Date souhaitée *</label>
                  <input name="date" type="date" value={form.date} onChange={handle} required min={new Date().toISOString().split('T')[0]} />
                </div>
                <div className="rdv-group">
                  <label>Créneau horaire *</label>
                  <select name="creneau" value={form.creneau} onChange={handle} required>
                    <option value="">Choisir un créneau...</option>
                    {creneaux.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div className="rdv-group">
                <label>Motif de la consultation *</label>
                <select name="motif" value={form.motif} onChange={handle} required>
                  <option value="">Sélectionner un motif...</option>
                  {motifs.map(m => <option key={m}>{m}</option>)}
                </select>
              </div>
              <div className="rdv-group">
                <label>Informations complémentaires</label>
                <textarea name="message" value={form.message} onChange={handle} rows={4} placeholder="Décrivez brièvement votre situation..." />
              </div>

              <p className="rdv-privacy">
                <span className="material-icons">lock</span>
                Vos données sont traitées de manière strictement confidentielle.
              </p>

              <button type="submit" className="btn-primary rdv-submit">
                <span className="material-icons">event</span>
                Confirmer la demande de rendez-vous
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
