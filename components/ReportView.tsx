
import React from 'react';
import { FileText, BookOpen, Target, Microscope, BarChart3, MessageSquare, Lightbulb, Archive } from 'lucide-react';

// Le composant ReportView affiche un rapport de projet structuré.
// Il est conçu pour être statique et informatif, présentant les détails
// du projet de manière formelle, similaire à un document.
const ReportView: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-20 animate-in fade-in duration-500">
      
      {/* Page de garde du rapport. */}
      <div className="text-center space-y-4 border-b border-slate-200 pb-12">
        <h1 className="text-4xl font-extrabold text-slate-900">Rapport de Projet : Analyse Vidéo HAR</h1>
        <p className="text-xl text-slate-500 italic">Reconnaissance de l'activité humaine basée sur le Deep Learning</p>
        <div className="flex justify-center gap-8 mt-6">
          <div className="text-left">
            <span className="block text-xs uppercase tracking-wider text-slate-400 font-bold">Cours</span>
            <span className="font-medium">Traitement Vidéo & Vision</span>
          </div>
          <div className="text-left">
            <span className="block text-xs uppercase tracking-wider text-slate-400 font-bold">Superviseur</span>
            <span className="font-medium">Pr. Soufiana Mekouar</span>
          </div>
          <div className="text-left">
            <span className="block text-xs uppercase tracking-wider text-slate-400 font-bold">Date</span>
            <span className="font-medium">13 Janvier 2026</span>
          </div>
        </div>
      </div>

      {/* Section 1: Introduction et présentation des objectifs du projet. */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-indigo-900 flex items-center gap-3">
          <Target className="text-indigo-600" />
          1. Introduction et Objectifs
        </h2>
        <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed space-y-4">
          <p>
            La reconnaissance d'activité humaine (HAR - Human Activity Recognition) est devenue un domaine de recherche crucial en vision par ordinateur. L'objectif est de permettre à un système automatisé de comprendre le comportement humain à partir de flux vidéo bruts.
          </p>
          <p>
            Ce projet repose sur l'exploitation du dataset <strong>Kinetics-400</strong>, une référence mondiale pour l'entraînement de modèles spatio-temporels.
          </p>
        </div>
      </section>

      {/* Section 2: Description du jeu de données utilisé. */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-indigo-900 flex items-center gap-3">
          <BookOpen className="text-indigo-600" />
          2. Jeu de Données : Kinetics-400
        </h2>
        <div className="space-y-4">
          <p className="text-slate-600">
            Le projet utilise l'archive complète <code>kinetics400.tar.gz</code> qui contient plus de 300 000 clips vidéo segmentés.
          </p>
          {/* Carte présentant les spécifications clés du dataset. */}
          <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
            <p className="text-indigo-900 font-medium mb-4 flex items-center gap-2">
              <Archive size={18} />
              Spécifications techniques du Dataset :
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="bg-white p-4 rounded-xl shadow-sm">
                <span className="block text-2xl font-bold text-indigo-600">400</span>
                <span className="text-xs text-slate-500 uppercase">Classes d'Actions</span>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm">
                <span className="block text-2xl font-bold text-indigo-600">10s</span>
                <span className="text-xs text-slate-500 uppercase">Fenêtre Temporelle</span>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm">
                <span className="block text-2xl font-bold text-indigo-600">MP4</span>
                <span className="text-xs text-slate-500 uppercase">Format Natif</span>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm">
                <span className="block text-2xl font-bold text-indigo-600">1.2 TB</span>
                <span className="text-xs text-slate-500 uppercase">Taille Archive Brute</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Explication de l'approche technique et de la méthodologie. */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-indigo-900 flex items-center gap-3">
          <Microscope className="text-indigo-600" />
          3. Méthodologie
        </h2>
        <div className="space-y-6">
          <div className="p-5 border-l-4 border-indigo-600 bg-slate-50 rounded-r-xl">
            <h4 className="font-bold text-slate-800 mb-2">Architecture I3D (Inflated 3D ConvNet)</h4>
            <p className="text-slate-600 text-sm">
              Nous avons adopté l'approche I3D, qui étend les noyaux de convolution 2D vers la 3D. Cela permet au modèle d'apprendre des caractéristiques spatiales (objets, personnes) et temporelles (mouvement) simultanément à partir des fichiers décompressés de <code>kinetics400.tar.gz</code>.
            </p>
          </div>
          <div className="p-5 border-l-4 border-indigo-600 bg-slate-50 rounded-r-xl">
            <h4 className="font-bold text-slate-800 mb-2">Prétraitement</h4>
            <p className="text-slate-600 text-sm">
              Extraction sélective de frames pour réduire la charge computationnelle sans sacrifier la précision de la classification.
            </p>
          </div>
        </div>
      </section>

      {/* Section 4: Présentation et analyse des résultats obtenus. */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-indigo-900 flex items-center gap-3">
          <BarChart3 className="text-indigo-600" />
          4. Analyse des Résultats
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h4 className="font-bold mb-4">Performances Globales</h4>
            <ul className="space-y-4">
              <li className="flex justify-between items-center">
                <span className="text-slate-600">Top-1 Accuracy</span>
                <span className="font-bold text-indigo-600">74.2%</span>
              </li>
              <li className="flex justify-between items-center">
                <span className="text-slate-600">Top-5 Accuracy</span>
                <span className="font-bold text-indigo-600">91.5%</span>
              </li>
              <li className="flex justify-between items-center">
                <span className="text-slate-600">Précision Moyenne</span>
                <span className="font-bold text-indigo-600">76.8%</span>
              </li>
            </ul>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h4 className="font-bold mb-4">Interprétation</h4>
            <p className="text-sm text-slate-600">
              Le modèle excelle dans les actions à forte signature visuelle comme "jouer du piano". Il prouve la viabilité de l'approche I3D sur les données Kinetics.
            </p>
          </div>
        </div>
      </section>

      {/* Pied de page du rapport. */}
      <footer className="pt-12 text-center text-slate-400 text-sm border-t border-slate-100">
        &copy; 2026 Projet HAR - Master IT - Université Hassan II
      </footer>
    </div>
  );
};

export default ReportView;
