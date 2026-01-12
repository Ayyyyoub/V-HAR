
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Play, Layout, Database, Activity, Target } from 'lucide-react';

// Données statiques pour chaque diapositive de la présentation.
// Chaque objet contient un titre, un sous-titre et le contenu JSX à afficher.
const slides = [
  {
    title: "Analyse Vidéo pour la Reconnaissance de l'Activité Humaine",
    subtitle: "Soutenance de Projet - Traitement Vidéo",
    content: (
      <div className="text-center space-y-8 py-12">
        <div className="flex justify-center">
          <div className="bg-indigo-600 p-6 rounded-3xl shadow-2xl animate-bounce">
            <Activity size={64} className="text-white" />
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-indigo-600 font-bold tracking-widest uppercase">Master IT</p>
          <p className="text-slate-500 text-lg">Pr. Soufiana Mekouar</p>
        </div>
      </div>
    )
  },
  {
    title: "Objectifs du Projet",
    subtitle: "Comprendre et Classifier",
    content: (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8">
        <div className="bg-indigo-50 p-6 rounded-2xl flex flex-col items-center text-center gap-4">
          <Target className="text-indigo-600 w-12 h-12" />
          <h4 className="font-bold text-lg">Détection Automatique</h4>
          <p className="text-slate-600">Identifier les mouvements humains dans un flux vidéo dynamique.</p>
        </div>
        <div className="bg-blue-50 p-6 rounded-2xl flex flex-col items-center text-center gap-4">
          <Layout className="text-blue-600 w-12 h-12" />
          <h4 className="font-bold text-lg">Analyse Temporelle</h4>
          <p className="text-slate-600">Utiliser le contexte temporel pour distinguer les actions.</p>
        </div>
      </div>
    )
  },
  {
    title: "Dataset : Kinetics-400",
    subtitle: "La base du Deep Learning",
    content: (
      <div className="space-y-6 py-4">
        <div className="flex items-center gap-6 bg-slate-900 text-white p-8 rounded-3xl overflow-hidden relative shadow-xl">
           <div className="z-10 space-y-4">
              <h3 className="text-4xl font-black">400 Actions</h3>
              <p className="text-slate-400 max-w-sm italic">De 'Air Drumming' à 'Zumba'</p>
           </div>
           <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-gradient-to-l from-indigo-500/20 to-transparent"></div>
           <Database className="absolute right-8 opacity-20 w-32 h-32" />
        </div>
        <div className="grid grid-cols-3 gap-4">
           <div className="bg-slate-100 p-4 rounded-xl text-center">
              <p className="text-xs font-bold text-slate-400 uppercase mb-1">Source</p>
              <p className="font-bold">YouTube</p>
           </div>
           <div className="bg-slate-100 p-4 rounded-xl text-center">
              <p className="text-xs font-bold text-slate-400 uppercase mb-1">Durée</p>
              <p className="font-bold">10 Sec</p>
           </div>
           <div className="bg-slate-100 p-4 rounded-xl text-center">
              <p className="text-xs font-bold text-slate-400 uppercase mb-1">Taille</p>
              <p className="font-bold">~300k Vidéos</p>
           </div>
        </div>
      </div>
    )
  },
  {
    title: "Méthodologie Technique",
    subtitle: "Architecture & Training",
    content: (
      <div className="space-y-4 py-4">
        <div className="flex items-center gap-4 p-4 border border-indigo-100 rounded-xl">
          <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold shrink-0">1</div>
          <div>
            <h5 className="font-bold">Modèle I3D</h5>
            <p className="text-sm text-slate-500">Inflated Inception pour capturer l'espace-temps.</p>
          </div>
        </div>
        <div className="flex items-center gap-4 p-4 border border-indigo-100 rounded-xl">
          <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold shrink-0">2</div>
          <div>
            <h5 className="font-bold">Augmentation de Données</h5>
            <p className="text-sm text-slate-500">Color jittering & random crops pour la robustesse.</p>
          </div>
        </div>
        <div className="flex items-center gap-4 p-4 border border-indigo-100 rounded-xl">
          <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold shrink-0">3</div>
          <div>
            <h5 className="font-bold">Optimiseur Adam</h5>
            <p className="text-sm text-slate-500">Learning rate variable pour une convergence rapide.</p>
          </div>
        </div>
      </div>
    )
  },
  {
    title: "Résultats & Conclusion",
    subtitle: "Performance et Perspectives",
    content: (
      <div className="space-y-8 py-4">
        <div className="grid grid-cols-2 gap-8">
          <div className="text-center">
            <p className="text-5xl font-black text-indigo-600">74%</p>
            <p className="text-slate-500 font-medium">Top-1 Accuracy</p>
          </div>
          <div className="text-center">
            <p className="text-5xl font-black text-green-600">91%</p>
            <p className="text-slate-500 font-medium">Top-5 Accuracy</p>
          </div>
        </div>
        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
          <h5 className="font-bold mb-2">Conclusion</h5>
          <p className="text-slate-600 text-sm italic">"Le passage de la 2D à la 3D est essentiel pour la compréhension sémantique de l'activité humaine."</p>
        </div>
      </div>
    )
  }
];

// Le composant PresentationView affiche un diaporama interactif.
// Il gère l'état de la diapositive actuelle et permet la navigation entre elles.
const PresentationView: React.FC = () => {
  // État pour suivre l'index de la diapositive actuellement affichée.
  const [currentSlide, setCurrentSlide] = useState(0);

  // Fonctions pour naviguer à la diapositive suivante ou précédente, avec des limites pour ne pas dépasser le tableau.
  const nextSlide = () => setCurrentSlide((prev) => Math.min(prev + 1, slides.length - 1));
  const prevSlide = () => setCurrentSlide((prev) => Math.max(prev - 1, 0));

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] space-y-8">
      {/* Conteneur principal de la diapositive avec un style de carte. */}
      <div className="w-full max-w-5xl bg-white rounded-[2rem] shadow-2xl border border-slate-200 overflow-hidden flex flex-col min-h-[500px]">
        
        {/* En-tête de la diapositive affichant le titre, le sous-titre et le compteur. */}
        <div className="p-8 border-b border-slate-100 flex justify-between items-start">
          <div className="space-y-1">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">{slides[currentSlide].title}</h2>
            <p className="text-indigo-600 font-medium">{slides[currentSlide].subtitle}</p>
          </div>
          <div className="bg-slate-100 px-3 py-1 rounded-full text-sm font-bold text-slate-500">
            {currentSlide + 1} / {slides.length}
          </div>
        </div>

        {/* Zone de contenu principal de la diapositive, avec une animation d'entrée. */}
        <div className="flex-1 p-12 flex flex-col justify-center animate-in fade-in slide-in-from-right-4 duration-300">
          {slides[currentSlide].content}
        </div>

        {/* Pied de page de la diapositive avec les contrôles de navigation. */}
        <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
          {/* Bouton pour aller à la diapositive précédente, désactivé si c'est la première. */}
          <button 
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className="p-3 rounded-full hover:bg-slate-200 disabled:opacity-30 transition-all"
          >
            <ChevronLeft size={24} />
          </button>
          
          {/* Indicateurs visuels pour montrer la diapositive actuelle. */}
          <div className="flex gap-2">
            {slides.map((_, i) => (
              <div 
                key={i} 
                className={`h-2 rounded-full transition-all duration-300 ${i === currentSlide ? 'w-8 bg-indigo-600' : 'w-2 bg-slate-300'}`}
              />
            ))}
          </div>

          {/* Bouton pour aller à la diapositive suivante, désactivé si c'est la dernière. */}
          <button 
            onClick={nextSlide}
            disabled={currentSlide === slides.length - 1}
            className="p-3 rounded-full hover:bg-slate-200 disabled:opacity-30 transition-all"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
      
      <p className="text-slate-400 text-sm font-medium">Utilisez les flèches pour naviguer</p>
    </div>
  );
};

export default PresentationView;
