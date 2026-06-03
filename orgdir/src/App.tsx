import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import OrgDetail from './pages/OrgDetail';
import SearchPage from './pages/SearchPage';
import CategoryPage from './pages/CategoryPage';
import CategoriesPage from './pages/CategoriesPage';
import AdminPage from './pages/AdminPage';

function Footer() {
  return (
    <footer style={{
      background: '#1a1a2e', color: '#9ca3af',
      padding: '40px 20px', marginTop: 60, textAlign: 'center',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: 'linear-gradient(135deg, #0066ff, #6c63ff)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16,
          }}>🌐</div>
          <span style={{ fontWeight: 800, color: '#fff', fontSize: 18 }}>OrgDir<span style={{ color: '#60a5fa' }}>SL</span></span>
        </div>
        <p style={{ fontSize: 14, marginBottom: 8 }}>The trusted directory for organizations in Sierra Leone</p>
        <p style={{ fontSize: 12, opacity: 0.6 }}>© {new Date().getFullYear()} OrgDirSL · All rights reserved</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <div style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/org/:id" element={<OrgDetail />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/category/:category" element={<CategoryPage />} />
            <Route path="/categories" element={<CategoriesPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
