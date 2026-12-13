import React from 'react';
import './PageHero.css';

export default function PageHero({ title, subtitle, breadcrumb }) {
  return (
    <section className="page-hero">
      <div className="page-hero-overlay" />
      <div className="container page-hero-content">
        <p className="page-hero-breadcrumb">{breadcrumb}</p>
        <h1>{title}</h1>
        {subtitle && <p className="page-hero-sub">{subtitle}</p>}
      </div>
    </section>
  );
}
