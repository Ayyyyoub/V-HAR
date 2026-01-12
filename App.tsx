
import React, { useState, useEffect } from 'react';
import { Layout, Play, Terminal, GraduationCap, Calendar, Sun, Moon, Users } from 'lucide-react';
import Dashboard from './components/Dashboard';
import DemoView from './components/DemoView';
import LocalGuideView from './components/LocalGuideView';
import { ViewState } from './types';

// Le composant App est le composant racine de l'application.
// Il gère la navigation principale, le thème (clair/sombre) et l'affichage des différentes vues.
const App: React.FC = () => {
  // État pour suivre la vue actuellement affichée à l'utilisateur.
  const [currentView, setCurrentView] = useState<ViewState>('home');
  // État pour gérer le mode sombre de l'interface.
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Effet pour appliquer/retirer la classe 'dark' au document HTML
  // en fonction de l'état isDarkMode.
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Structure de navigation de l'application.
  // Chaque objet représente un lien dans la barre latérale.
  const navigation = [
    { id: 'home', name: 'Vue d\'ensemble', icon: Layout },
    { id: 'demo', name: 'Exécution HAR', icon: Play },
    { id: 'guide', name: 'Documentation', icon: Terminal },
  ];

  // Fonction pour rendre le composant de contenu principal
  // en fonction de la vue actuelle.
  const renderContent = () => {
    switch (currentView) {
      case 'home': return <Dashboard onStart={() => setCurrentView('demo')} />;
      case 'demo': return <DemoView isDarkMode={isDarkMode} />;
      case 'guide': return <LocalGuideView />;
      default: return <Dashboard onStart={() => setCurrentView('demo')} />;
    }
  };

  return (
    // Conteneur principal de l'application avec gestion des styles clair/sombre.
    <div className={`min-h-screen flex flex-col md:flex-row font-sans transition-colors duration-500 ${isDarkMode ? 'bg-[#0a0f1e] text-slate-100' : 'bg-white text-slate-900'}`}>
      
      {/* Barre latérale de navigation professionnelle et dynamique. */}
      <nav className="w-full md:w-72 flex-shrink-0 flex flex-col sticky top-0 md:h-screen z-50 bg-[#0f172a] text-white border-r border-white/5 shadow-2xl">
        <div className="p-10 flex items-center justify-between">
          {/* Logo et titre du projet. */}
          <div className="flex flex-col">
            <span className="text-3xl font-black tracking-tighter text-indigo-400">V-HAR</span>
            <span className="text-[10px] font-bold text-slate-500 tracking-[0.3em] uppercase mt-1">Project Portal</span>
          </div>
          {/* Bouton pour basculer entre le mode clair et sombre. */}
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 transition-all text-indigo-300 border border-white/10"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
        
        {/* Section de navigation principale. */}
        <div className="flex-1 px-6">
          <div className="mb-10">
            <p className="px-4 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4">Navigation Principale</p>
            <ul className="space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = currentView === item.id;
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => setCurrentView(item.id as ViewState)}
                      className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300 text-sm font-bold ${
                        isActive 
                          ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 translate-x-1' 
                          : 'text-slate-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                      <span>{item.name}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        
        {/* Pied de page contextuel académique. */}
        <div className="p-8 bg-black/20 border-t border-white/5 space-y-5">
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <GraduationCap size={16} className="text-indigo-500 mt-0.5" />
              <div className="flex flex-col">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Encadrant</span>
                <span className="text-xs font-bold text-slate-200">Pr. Soufiana Mekouar</span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Calendar size={16} className="text-indigo-500 mt-0.5" />
              <div className="flex flex-col">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Session</span>
                <span className="text-xs font-bold text-slate-200">Année 2025 / 2026</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Zone de contenu principal. */}
      <main className="flex-1 overflow-y-auto p-8 md:p-16 lg:p-20 relative">
        <div className="max-w-6xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
