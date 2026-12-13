import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import PageHero from '../components/PageHero';
import './Contact.css';

export default function Contact() {
  const location = useLocation();
  const defaultType = new URLSearchParams(location.search).get('type') === 'rdv' ? 'rdv' : 'message';
  const [form, setForm] = useState({ nom: '', email: '', telephone: '', sujet: '', message: '', type: defaultType });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (defaultType === 'rdv') {
      document.querySelector('.form-type-tabs button:last-child')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [defaultType]);
  const [sent, setSent] = useState(false);

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = e => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <main>
      <PageHero
        breadcrumb="Accueil / Contact"
        title="Contactez-Nous"
        subtitle="Nous sommes à votre disposition pour répondre à toutes vos questions juridiques."
      />

      <section className="section">
        <div className="container contact-grid">
          {/* INFOS */}
          <div className="contact-info">
            <p className="section-eyebrow">Coordonnées</p>
            <h2 className="section-title">Nous Joindre</h2>
            <div className="gold-line" />

            <div className="contact-items">
              <div className="contact-item">
                <div className="ci-icon"><span className="material-icons">phone</span></div>
                <div>
                  <div className="ci-label">Téléphone</div>
                  <a href="tel:+237677961012">+237 677 961 012</a>
                </div>
              </div>
              <div className="contact-item">
                <div className="ci-icon"><span className="material-icons">location_on</span></div>
                <div>
                  <div className="ci-label">Adresse postale</div>
                  <span>BP 5164, Yaoundé, Cameroun</span>
                </div>
              </div>
              <div className="contact-item">
                <div className="ci-icon"><span className="material-icons">email</span></div>
                <div>
                  <div className="ci-label">Email</div>
                  <span>Non confirmé</span>
                </div>
              </div>
              <div className="contact-item">
                <div className="ci-icon"><span className="material-icons">map</span></div>
                <div>
                  <div className="ci-label">Adresse physique</div>
                  <span>VGW3+X52, Avenue Jean-Paul II, Yaoundé</span>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/237677961012"
              target="_blank"
              rel="noreferrer"
              className="whatsapp-btn"
            >
              <span className="material-icons" style={{fontSize:'18px',verticalAlign:'middle',marginRight:'6px'}}>chat</span>Contacter via WhatsApp
            </a>

            <div className="map-placeholder">
              <iframe
                title="Cabinet ESSIMI-AVOCATS"
                src="https://www.google.com/maps?q=VGW3%2BX52,+Avenue+Jean-Paul+II,+Yaound%C3%A9&output=embed"
                width="100%"
                height="220"
                style={{border:0, borderRadius:'8px'}}
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>

          {/* FORMULAIRE */}
          <div className="contact-form-col">
            <p className="section-eyebrow">Formulaire</p>
            <h2 className="section-title">Envoyer un Message</h2>
            <div className="gold-line" />

            {sent ? (
              <div className="success-msg">
                <div className="success-icon">✓</div>
                <h3>Message envoyé !</h3>
                <p>Nous avons bien reçu votre message. Maître ESSIMI ZIBI vous répondra dans les meilleurs délais.</p>
                <button className="btn-primary" onClick={() => setSent(false)}>Nouveau message</button>
              </div>
            ) : (
              <form onSubmit={submit} className="contact-form">
                <div className="form-type-tabs">
                  <button
                    type="button"
                    className={form.type === 'message' ? 'active' : ''}
                    onClick={() => setForm({ ...form, type: 'message' })}
                  >
                    Message
                  </button>
                  <button
                    type="button"
                    className={form.type === 'rdv' ? 'active' : ''}
                    onClick={() => setForm({ ...form, type: 'rdv' })}
                  >
                    Prise de RDV
                  </button>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Nom complet *</label>
                    <input name="nom" value={form.nom} onChange={handle} required placeholder="Votre nom" />
                  </div>
                  <div className="form-group">
                    <label>Email *</label>
                    <input name="email" type="email" value={form.email} onChange={handle} required placeholder="votre@email.com" />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Téléphone</label>
                    <input name="telephone" value={form.telephone} onChange={handle} placeholder="+237 6XX XXX XXX" />
                  </div>
                  <div className="form-group">
                    <label>Sujet *</label>
                    <select name="sujet" value={form.sujet} onChange={handle} required>
                      <option value="">Sélectionner...</option>
                      <option>Conseil juridique</option>
                      <option>Droit des affaires</option>
                      <option>Droit OHADA</option>
                      <option>Arbitrage</option>
                      <option>Contentieux</option>
                      <option>Autre</option>
                    </select>
                  </div>
                </div>

                {form.type === 'rdv' && (
                  <div className="form-group">
                    <label>Date souhaitée</label>
                    <input name="date" type="date" onChange={handle} />
                  </div>
                )}

                <div className="form-group">
                  <label>Message *</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handle}
                    required
                    rows={5}
                    placeholder="Décrivez brièvement votre situation ou votre demande..."
                  />
                </div>

                <p className="form-privacy">
                  <span className="material-icons" style={{fontSize:'16px',verticalAlign:'middle',marginRight:'4px'}}>lock</span>Vos données sont traitées de manière confidentielle et ne seront pas partagées avec des tiers.
                </p>

                <button type="submit" className="btn-primary form-submit">
                  {form.type === 'rdv' ? 'Demander un Rendez-vous' : 'Envoyer le Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
