
import React from 'react';
import { Terminal, Copy, CheckCircle, Smartphone, Monitor } from 'lucide-react';

// Le composant LocalGuideView fournit un guide d'installation
// pour configurer et lancer l'application en environnement local.
const LocalGuideView: React.FC = () => {
  // Snippet de code contenant les commandes d'installation et de démarrage.
  const codeSnippet = `npm install
npm run dev`;

  /**
   * Copie le texte fourni dans le presse-papiers de l'utilisateur.
   * @param text - Le texte à copier.
   */
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // On pourrait ajouter une notification "Copié !" ici pour un meilleur feedback utilisateur.
  };

  return (
    <div className="max-w-4xl space-y-16 animate-in fade-in duration-500">
      {/* En-tête de la page de documentation. */}
      <div className="space-y-4">
        <h2 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">Installation Système</h2>
        <p className="text-lg text-slate-500 dark:text-slate-400 leading-relaxed">Guide de déploiement pour l'analyse locale HAR 2025/2026.</p>
      </div>

      {/* Grille contenant les différentes étapes du guide. */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-12">
          
          {/* Section 1: Prérequis logiciels. */}
          <section className="space-y-6">
            <div className="flex items-center gap-4 text-indigo-600 dark:text-indigo-400 font-black uppercase text-xs tracking-[0.2em]">
              <span className="w-8 h-8 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">1</span>
              Prérequis Logiciels
            </div>
            <div className="pl-12 space-y-4 text-slate-600 dark:text-slate-400">
               <div className="flex items-center gap-3">
                 <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                 <p className="text-sm font-medium">Node.js Engine (v18.0+)</p>
               </div>
               <div className="flex items-center gap-3">
                 <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                 <p className="text-sm font-medium">NPM Package Manager</p>
               </div>
               <div className="flex items-center gap-3">
                 <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                 <p className="text-sm font-medium">Navigateur basé sur Chromium</p>
               </div>
            </div>
          </section>

          {/* Section 2: Configuration de l'environnement. */}
          <section className="space-y-6">
            <div className="flex items-center gap-4 text-indigo-600 dark:text-indigo-400 font-black uppercase text-xs tracking-[0.2em]">
              <span className="w-8 h-8 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">2</span>
              Environnement
            </div>
            <p className="text-slate-600 dark:text-slate-400 text-sm pl-12 leading-relaxed font-medium">
              Extraire les sources dans un répertoire local. Configurer le fichier <code className="bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-indigo-600 dark:text-indigo-400 font-mono">.env</code> avec votre clé d'API Google AI.
            </p>
          </section>
        </div>

        {/* Section 3: Commandes d'initialisation. */}
        <section className="space-y-6">
          <div className="flex items-center gap-4 text-indigo-600 dark:text-indigo-400 font-black uppercase text-xs tracking-[0.2em]">
            <span className="w-8 h-8 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">3</span>
            Initialisation
          </div>
          <div className="pl-4 space-y-4">
            <div className="relative group">
              {/* Effet de lueur décoratif derrière le bloc de code. */}
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-blue-600 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
              {/* Bloc de code pré-formaté. */}
              <pre className="relative bg-slate-900 p-8 rounded-[2rem] text-indigo-300 font-mono text-sm leading-loose overflow-x-auto shadow-2xl">
                <code>{codeSnippet}</code>
              </pre>
              {/* Bouton pour copier les commandes dans le presse-papiers. */}
              <button 
                onClick={() => copyToClipboard(codeSnippet)}
                className="absolute right-6 top-6 p-3 bg-white/5 text-white rounded-xl hover:bg-white/10 transition-colors border border-white/10"
                title="Copier les commandes"
              >
                <Copy size={16} />
              </button>
            </div>
          </div>
        </section>
      </div>

      
    </div>
  );
};

export default LocalGuideView;
