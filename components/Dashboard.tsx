
import React from 'react';
import { Play, ArrowRight, Database, Layers, CheckCircle, Users, GraduationCap, ChevronRight } from 'lucide-react';

interface Props {
  // Fonction à exécuter lorsque l'utilisateur clique sur le bouton de démarrage.
  onStart: () => void;
}

// Le composant Dashboard est la page d'accueil de l'application.
// Il présente le projet, l'équipe et fournit un point d'entrée pour lancer la démo.
const Dashboard: React.FC<Props> = ({ onStart }) => {
  // Liste des membres de l'équipe du projet.
  const team = [
    'EL GHIOUAN Ansam',
    'BENCHERAIK Abdessamad',
    'EL GHIOUAN Israe',
    'MAGHNOUJ Ayoub'
  ];

  return (
    // Conteneur principal avec une animation d'entrée.
    <div className="space-y-24 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      
      {/* Section Hero: Titre principal et appel à l'action. */}
      <div className="space-y-10 py-6">
        <div className="space-y-6">
          {/* Badge d'information sur le cours et le professeur. */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600/5 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-black text-[10px] uppercase tracking-[0.25em] border border-indigo-600/10 dark:border-indigo-500/20">
            <GraduationCap size={14} />
            <span>UM5-FS • Pr. Soufiana Mekouar</span>
          </div>
          {/* Titre principal de la page. */}
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-black dark:text-white tracking-tighter leading-[0.95] max-w-4xl">
            
            <span className="text-indigo-600 dark:text-indigo-500"> Vision Artificielle <br className="hidden md:block"/> & Activité Humaine.</span>
          </h1>
        </div>
        {/* Description du projet. */}
        <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed font-medium">
          Une plateforme d'analyse intelligente exploitant le dataset <span className="text-black dark:text-white font-bold">Kinetics-400</span> pour classifier les actions humaines en temps réel.
        </p>
        {/* Actions principales pour l'utilisateur. */}
        <div className="flex flex-wrap gap-4 pt-6">
          {/* Bouton pour lancer la démonstration de l'analyse. */}
          <button 
            onClick={onStart}
            className="group flex items-center gap-4 bg-indigo-600 text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-600/40 active:scale-95"
          >
            Lancer l'Exécution
            <Play size={20} fill="currentColor" className="group-hover:translate-x-1 transition-transform" />
          </button>
          <div className="flex items-center gap-3 px-6 py-5 text-slate-400 dark:text-slate-600 font-bold text-sm tracking-widest uppercase">
            Année Universitaire 2025/2026
          </div>
        </div>
      </div>

      {/* Grille des fonctionnalités: Présente les aspects techniques clés du projet. */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-slate-100 dark:border-white/5">
        {[
          { icon: Database, title: "Dataset Kinetics-400", desc: "Traitement massif de 400 catégories d'actions humaines diversifiées." },
          { icon: Layers, title: "Spatio-Temporel", desc: "Analyse avancée des mouvements sur une fenêtre glissante de 10s." },
          { icon: CheckCircle, title: "Deep Learning I3D", desc: "Architecture de pointe optimisée pour la vision dynamique." }
        ].map((item, i) => (
          // Carte individuelle pour chaque fonctionnalité.
          <div key={i} className="group p-10 bg-slate-50 dark:bg-white/5 rounded-[2.5rem] border border-transparent hover:border-indigo-500/20 transition-all duration-500">
            <div className="w-14 h-14 bg-white dark:bg-slate-900 rounded-2xl flex items-center justify-center text-indigo-600 dark:text-indigo-500 shadow-sm mb-6 group-hover:scale-110 transition-transform">
              <item.icon size={28} />
            </div>
            <h3 className="text-slate-500 dark:text-slate-700 leading-relaxed font-medium text-2xl">{item.title}</h3>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-medium">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Pied de page de l'équipe: Affiche les membres de l'équipe. */}
      <div className="pt-10">
        <div className="bg-slate-900 text-white rounded-[3rem] p-10 md:p-14 shadow-2xl overflow-hidden relative">
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
            {/* Informations sur l'équipe. */}
            <div className="space-y-3 text-center md:text-left">
              <div className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.4em] flex items-center justify-center md:justify-start gap-3 mb-2">
                <Users size={16} />
                Équipe de Recherche
              </div>
              <h4 className="text-3xl font-black tracking-tight">V-HAR Analysts</h4>
              <p className="text-slate-400 text-sm font-medium">Développement et intégration du modèle HAR 2025/2026.</p>
            </div>
            
            {/* Liste des noms des membres de l'équipe. */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-6">
              {team.map((name, index) => (
                <div key={index} className="flex items-center gap-4 group">
                  <div className="w-2 h-2 rounded-full bg-indigo-500 group-hover:scale-150 transition-transform"></div>
                  <span className="text-sm font-black text-slate-100 tracking-wide uppercase group-hover:text-indigo-400 transition-colors">
                    {name}
                  </span>
                </div>
              ))}
            </div>
          </div>
          {/* Éléments décoratifs en arrière-plan. */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-indigo-600/20 rounded-full blur-[80px]"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-blue-600/10 rounded-full blur-[80px]"></div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
