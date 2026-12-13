import React, { useState, useRef, useEffect } from 'react';
import './ChatBot.css';

const FAQ = [
  {
    keywords: ['bonjour', 'bonsoir', 'salut', 'hello', 'hi', 'bonne journee', 'bonne soiree'],
    fr: 'Bonjour ! Je suis l\'assistant du Cabinet ESSIMI-AVOCATS. Je peux vous renseigner sur nos services, nos honoraires, nos horaires ou vous aider à prendre rendez-vous. Comment puis-je vous aider ?',
    en: 'Hello! I am the assistant of Cabinet ESSIMI-AVOCATS. I can help you with our services, fees, hours or booking an appointment. How can I help you?',
  },
  {
    keywords: ['rendez-vous', 'rdv', 'consultation', 'rencontrer', 'appointment', 'meet', 'schedule', 'book', 'réserver', 'disponible', 'voir', 'parler', 'entretien', 'premier'],
    fr: 'Pour prendre rendez-vous avec Maître ESSIMI ZIBI, appelez le +237 677 961 012, écrivez via WhatsApp ou utilisez la page Rendez-vous sur notre site.',
    en: 'To schedule an appointment with Maître ESSIMI ZIBI, call +237 677 961 012, write on WhatsApp or use the Rendez-vous page on our website.',
  },
  {
    keywords: ['ohada', 'arbitrage', 'ccja', 'arbitration', 'uniform law', 'acte uniforme', 'sentence'],
    fr: 'Le Cabinet ESSIMI dispose d\'une expertise reconnue en droit OHADA et arbitrage, avec des références devant la CCJA (Cour Commune de Justice et d\'Arbitrage).',
    en: 'Cabinet ESSIMI has recognized expertise in OHADA law and arbitration, with references before the CCJA (Common Court of Justice and Arbitration).',
  },
  {
    keywords: ['honoraires', 'tarif', 'prix', 'coût', 'frais', 'fees', 'cost', 'price', 'combien', 'payer', 'budget', 'gratuit', 'facturation'],
    fr: 'Les honoraires varient selon la nature et la complexité du dossier. Contactez-nous au +237 677 961 012 pour un premier entretien.',
    en: 'Fees vary depending on the nature and complexity of the case. Contact us at +237 677 961 012 for an initial consultation.',
  },
  {
    keywords: ['droit des affaires', 'entreprise', 'société', 'commercial', 'business law', 'company', 'corporate', 'contract', 'création', 'sarl', 'sa'],
    fr: 'Nous accompagnons les entreprises en droit des affaires : création de sociétés, contrats commerciaux, litiges, restructuration et conformité OHADA.',
    en: 'We assist businesses in commercial law: company formation, commercial contracts, disputes, restructuring and OHADA compliance.',
  },
  {
    keywords: ['contact', 'adresse', 'localisation', 'telephone', 'address', 'location', 'phone', 'reach', 'joindre', 'yaoundé', 'cameroun', 'jean-paul', 'boite postale'],
    fr: 'Cabinet ESSIMI-AVOCATS — Avenue Jean-Paul II, Yaoundé, Cameroun. Tél : +237 677 961 012. Vous pouvez aussi nous écrire via le formulaire de contact.',
    en: 'Cabinet ESSIMI-AVOCATS — Avenue Jean-Paul II, Yaoundé, Cameroon. Tel: +237 677 961 012. You can also reach us via the contact form.',
  },
  {
    keywords: ['avocat', 'maître', 'essimi', 'georges', 'lawyer', 'attorney', 'counsel', 'barrister', 'fleurik', 'zibi', 'phd', 'docteur', 'profil', 'biographie', 'parcours', 'qui', 'fondateur'],
    fr: 'Maître Georges Fleurik ESSIMI ZIBI est Docteur (PhD) en droit public, avocat au Barreau du Cameroun, expert en droit des affaires, droit OHADA et contentieux judiciaire.',
    en: 'Maître Georges Fleurik ESSIMI ZIBI holds a PhD in public law, is a lawyer at the Cameroon Bar, expert in business law, OHADA law and litigation.',
  },
  {
    keywords: ['services', 'domaines', 'compétences', 'pratique', 'practice', 'areas', 'expertise', 'proposez', 'faites', 'aide', 'aider', 'accompagner', 'besoin'],
    fr: 'Nos domaines : Conseil juridique, Contentieux, Droit des affaires, Droit OHADA, Arbitrage, Accompagnement des entreprises, Rédaction de documents juridiques.',
    en: 'Our practice areas: Legal advice, Litigation, Business law, OHADA law, Arbitration, Corporate support, Legal drafting.',
  },
  {
    keywords: ['contentieux', 'litige', 'tribunal', 'procédure', 'litigation', 'dispute', 'court', 'lawsuit', 'défendre', 'représenter'],
    fr: 'Nous représentons et défendons vos intérêts devant toutes les juridictions camerounaises, de la première instance aux juridictions supérieures.',
    en: 'We represent and defend your interests before all Cameroonian courts, from first instance to higher jurisdictions.',
  },
  {
    keywords: ['whatsapp', 'message', 'chat', 'write', 'écrire', 'envoyer', 'send', 'appel', 'appeler', 'numéro'],
    fr: 'Vous pouvez nous contacter directement via WhatsApp au +237 677 961 012 ou utiliser le formulaire de contact sur notre site.',
    en: 'You can contact us directly via WhatsApp at +237 677 961 012 or use the contact form on our website.',
  },
  {
    keywords: ['horaire', 'heure', 'ouvert', 'ouverture', 'hours', 'open', 'fermé', 'quand', 'matin', 'soir', 'lundi', 'vendredi', 'semaine'],
    fr: 'Le cabinet est ouvert du lundi au vendredi, de 08h00 à 18h00. Pour toute urgence, contactez-nous via WhatsApp au +237 677 961 012.',
    en: 'The office is open Monday to Friday, from 8am to 6pm. For urgent matters, contact us via WhatsApp at +237 677 961 012.',
  },
  {
    keywords: ['publication', 'article', 'recherche', 'académique', 'marchés financiers', 'auteur', 'scientifique'],
    fr: 'Maître ESSIMI ZIBI est auteur de la publication scientifique « Les nouvelles sources du droit des marchés financiers » (juin 2022).',
    en: 'Maître ESSIMI ZIBI authored the scientific publication "New sources of financial markets law" (June 2022).',
  },
  {
    keywords: ['sni', 'samoa', 'référence', 'arrêt', 'investissement', 'national'],
    fr: 'Maître ESSIMI ZIBI a représenté la SNI — Arrêt CCJA n°022/2020 — et SAMOA COMPANY SARL — Arrêt CCJA n°152/2022.',
    en: 'Maître ESSIMI ZIBI represented SNI — CCJA ruling n°022/2020 — and SAMOA COMPANY SARL — CCJA ruling n°152/2022.',
  },
  {
    keywords: ['rédaction', 'contrat', 'acte', 'statut', 'document', 'drafting', 'deed', 'rédiger', 'analyser', 'protocole', 'accord', 'pacte'],
    fr: 'Nous rédigeons et analysons tous types de documents juridiques : contrats commerciaux, statuts de sociétés, protocoles d\'accord et actes légaux.',
    en: 'We draft and review all types of legal documents: commercial contracts, company statutes, memoranda of understanding and legal deeds.',
  },
];

function detectLang(input) {
  const enWords = ['the', 'is', 'are', 'what', 'how', 'can', 'do', 'your', 'you', 'i', 'we', 'have', 'need', 'want', 'help', 'please', 'thank', 'hello', 'hi', 'good'];
  const lower = input.toLowerCase();
  const enCount = enWords.filter(w => lower.split(/\s+/).includes(w)).length;
  return enCount >= 1 ? 'en' : 'fr';
}

function normalize(str) {
  return str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ');
}

function getBotResponse(input) {
  const lower = normalize(input);
  const lang = detectLang(input);
  for (const item of FAQ) {
    if (item.keywords.some(k => lower.includes(normalize(k)))) return item[lang];
  }
  return lang === 'en'
    ? 'Thank you for your question. For a precise answer, please contact us at +237 677 961 012 or via our contact form. Maître ESSIMI ZIBI will be happy to assist you.'
    : 'Merci pour votre question. Pour une réponse précise, contactez-nous au +237 677 961 012 ou via notre formulaire de contact. Maître ESSIMI ZIBI se fera un plaisir de vous répondre.';
}

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Bonjour / Hello! Je suis l\'assistant du Cabinet ESSIMI-AVOCATS. Comment puis-je vous aider? / How can I help you?' }
  ]);
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = () => {
    if (!input.trim()) return;
    const userMsg = { from: 'user', text: input };
    const botMsg = { from: 'bot', text: getBotResponse(input) };
    setMessages(prev => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const handleKey = (e) => { if (e.key === 'Enter') send(); };

  return (
    <div className="chatbot-wrapper">
      {open && (
        <div className="chatbot-box">
          <div className="chatbot-header">
            <div>
              <div className="chatbot-title">Assistant Juridique</div>
              <div className="chatbot-sub">Cabinet ESSIMI-AVOCATS</div>
            </div>
            <button onClick={() => setOpen(false)}><span className="material-icons">close</span></button>
          </div>
          <div className="chatbot-messages">
            {messages.map((m, i) => (
              <div key={i} className={`msg ${m.from}`}>
                <p>{m.text}</p>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>
          <div className="chatbot-input">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Posez votre question / Ask your question..."
            />
            <button onClick={send}><span className="material-icons">send</span></button>
          </div>
        </div>
      )}
      <button className="chatbot-toggle" onClick={() => setOpen(!open)}>
        {open ? <span className="material-icons">close</span> : <span className="material-icons">chat</span>}
      </button>
    </div>
  );
}
