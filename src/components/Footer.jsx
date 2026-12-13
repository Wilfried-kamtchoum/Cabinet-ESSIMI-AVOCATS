import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">CABINET ESSIMI</div>
            <div className="footer-logo-sub">AVOCATS</div>
            <p>Cabinet d'avocats basé à Yaoundé, Cameroun. Expertise juridique au service de vos droits.</p>
          </div>

          <div className="footer-col">
            <h4>Navigation</h4>
            <ul>
              <li><Link to="/">Accueil</Link></li>
              <li><Link to="/a-propos">À Propos</Link></li>
              <li><Link to="/notre-avocat">Notre Avocat</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/actualites">Actualités</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li>Conseil Juridique</li>
              <li>Droit des Affaires</li>
              <li>Droit OHADA</li>
              <li>Arbitrage</li>
              <li>Contentieux</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><span className="material-icons" style={{fontSize:'16px',verticalAlign:'middle',marginRight:'6px'}}>phone</span>+237 677 961 012</li>
              <li><span className="material-icons" style={{fontSize:'16px',verticalAlign:'middle',marginRight:'6px'}}>location_on</span>Avenue Jean-Paul II, Yaoundé</li>
              <li>
                <a
                  href="https://wa.me/237677961012"
                  target="_blank"
                  rel="noreferrer"
                  className="whatsapp-link"
                >
                  <span className="material-icons" style={{fontSize:'16px',verticalAlign:'middle',marginRight:'6px'}}>chat</span>WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Cabinet ESSIMI-AVOCATS. Tous droits réservés.</p>
          <p>Maître Georges Fleurik ESSIMI ZIBI — Barreau du Cameroun</p>
        </div>
      </div>
    </footer>
  );
}
