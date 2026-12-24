import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from './navbar/Navbar';
import useSeo from '../useSeo';

export default function NotFound() {
  useSeo({ title: 'Page not found | Mazen Hossny', description: 'This page does not exist.', path: '/404' });
  return (
    <main className="home-page">
      <Navbar />
      <div className="page-shell">
        <p className="pill">404</p>
        <h1 className="section-title">Page not found</h1>
        <p>الصفحة دي مش موجودة.</p>
        <p><Link to="/">Back home / ارجع للرئيسية</Link></p>
      </div>
    </main>
  );
}
