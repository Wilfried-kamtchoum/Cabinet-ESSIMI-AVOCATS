import React, { useState, useRef, useEffect } from 'react';
import './ChatBot.css';

const FAQ = [
  {
    keywords: ['rendez-vous', 'rdv', 'consultation', 'rencontrer', 'appointment', 'meet', 'schedule', 'book'],
    fr: 'Pour prendre rendez-vous avec Maître ESSIMI ZIBI, appelez le +237 677 961 012 ou utilisez notre formulaire en ligne sur la page Contact.',
    en: 'To schedule an appointment with Maître ESSIMI ZIBI, call +237 677 961 012 or use our online form on the Contact page.',
  },
  {
    keywords: ['ohada', 'arbitrage', 'ccja', 'arbitration', 'uniform law'],
    fr: 'Le Cabinet ESSIMI dispose d\'une expertise reconnue en droit OHADA et arbitrage, avec des références devant la CCJA (Cour Commune de Justice et d\'Arbitrage).',
    en: 'Cabinet ESSIMI has recognized expertise in OHADA law and arbitration, with references before the CCJA (Common Court of Justice and Arbitration).',
  },
  {
    keywords: ['honoraires', 'tarif', 'prix', 'coût', 'frais', 'fees', 'cost', 'price', 'rate', 'charge'],
    fr: 'Les honoraires varient selon la nature et la complexité du dossier. Contactez-nous au +237 677 961 012 pour un premier entretien.',
    en: 'Fees vary depending on the nature and complexity of the case. Contact us at +237 677 961 012 for an initial consultation.',
  },
  {
    keywords: ['droit des affaires', 'entreprise', 'société', 'commercial', 'business law', 'company', 'corporate', 'contract'],
    fr: 'Nous accompagnons les entreprises en droit des affaires : création de sociétés, contrats commerciaux, litiges, restructuration et conformité OHADA.',
    en: 'We assist businesses in commercial law: company formation, commercial contracts, disputes, restructuring and OHADA compliance.',
  },
  {
    keywords: ['contact', 'adresse', 'localisation', 'où', 'téléphone', 'address', 'location', 'phone', 'reach', 'find'],
    fr: 'Cabinet ESSIMI-AVOCATS — BP 5164, Yaoundé, Cameroun. Tél : +237 677 961 012. Vous pouvez aussi nous écrire via le formulaire de contact.',
    en: 'Cabinet ESSIMI-AVOCATS — BP 5164, Yaoundé, Cameroon. Tel: +237 677 961 012. You can also reach us via the contact form.',
  },
  {
    keywords: ['avocat', 'maître', 'essimi', 'georges', 'lawyer', 'attorney', 'counsel', 'barrister'],
    fr: 'Maître Georges Fleurik ESSIMI ZIBI est avocat inscrit au Barreau du Cameroun, avec une expertise en droit des affaires, droit OHADA et contentieux judiciaire.',
    en: 'Maître Georges Fleurik ESSIMI ZIBI is a lawyer registered at the Cameroon Bar, with expertise in business law, OHADA law and litigation.',
  },
  {
    keywords: ['services', 'domaines', 'compétences', 'pratique', 'practice', 'areas', 'expertise', 'offer'],
    fr: 'Nos domaines : Conseil juridique, Contentieux, Droit des affaires, Droit OHADA, Arbitrage, Accompagnement des entreprises, Rédaction de documents juridiques.',
    en: 'Our practice areas: Legal advice, Litigation, Business law, OHADA law, Arbitration, Corporate support, Legal drafting.',
  },
  {
    keywords: ['contentieux', 'litige', 'tribunal', 'procédure', 'litigation', 'dispute', 'court', 'lawsuit', 'sue'],
    fr: 'Nous représentons et défendons vos intérêts devant toutes les juridictions camerounaises, de la première instance aux juridictions supérieures.',
    en: 'We represent and defend your interests before all Cameroonian courts, from first instance to higher jurisdictions.',
  },
  {
    keywords: ['whatsapp', 'message', 'chat', 'write', 'écrire', 'envoyer', 'send'],
    fr: 'Vous pouvez nous contacter directement via WhatsApp au +237 677 961 012 ou utiliser le formulaire de contact sur notre site.',
    en: 'You can contact us directly via WhatsApp at +237 677 961 012 or use the contact form on our website.',
  },
];

function detectLang(input) {
  const enWords = ['the', 'is', 'are', 'what', 'how', 'can', 'do', 'your', 'you', 'i', 'we', 'have', 'need', 'want', 'help', 'please', 'thank', 'hello', 'hi', 'good'];
  const lower = input.toLowerCase();
  const enCount = enWords.filter(w => lower.split(/\s+/).includes(w)).length;
  return enCount >= 1 ? 'en' : 'fr';
}

function getBotResponse(input) {
  const lower = input.toLowerCase();
  const lang = detectLang(input);
  for (const item of FAQ) {
    if (item.keywords.some(k => lower.includes(k))) return item[lang];
  }
  return lang === 'en'
    ? 'Thank you for your question. For a precise answer, please contact us at +237 677 961 012 or via our contact form. Maître ESSIMI ZIBI will be happy to assist you.'
    : 'Merci pour votre question. Pour une réponse précise, contactez-nous au +237 677 961 012 ou via notre formulaire de contact. Maître ESSIMI ZIBI se fera un plaisir de vous répondre.';
}

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Bonjour / Hello! I am the assistant of Cabinet ESSIMI-AVOCATS. Comment puis-je vous aider? / How can I help you?' }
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
