
import React, { useState, useRef } from 'react';
import { Upload, AlertCircle, Loader2, Play, Video, BarChart2, ExternalLink, MousePointer2, Clock, Info } from 'lucide-react';
import { analyzeVideoContent } from '../services/geminiService';
import { ActivityResult } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface DemoViewProps {
  // Propriété pour savoir si le mode sombre est activé, afin d'adapter les styles du graphique.
  isDarkMode: boolean;
}

// Le composant DemoView est l'interface principale pour l'analyse vidéo.
// Il permet à l'utilisateur de téléverser une vidéo, de lancer l'analyse
// et de visualiser les résultats sous forme de liste et de graphique.
const DemoView: React.FC<DemoViewProps> = ({ isDarkMode }) => {
  // États pour gérer le fichier vidéo, l'état du chargement et les résultats.
  const [videoFile, setVideoFile] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<ActivityResult[]>([]);
  const [error, setError] = useState<string | null>(null);
  
  // Référence pour accéder à l'input de type 'file' qui est caché.
  const fileInputRef = useRef<HTMLInputElement>(null);

  /**
   * Gère la sélection du fichier vidéo par l'utilisateur.
   * Lit le fichier et le stocke en tant que Data URL.
   * @param event - L'événement de changement de l'input file.
   */
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Valide la taille du fichier pour éviter des uploads trop longs ou coûteux.
      if (file.size > 25 * 1024 * 1024) { // Limite à 25MB
        setError("Fichier trop volumineux (max 25Mo).");
        return;
      }
      
      const reader = new FileReader();
      reader.onload = (e) => {
        setVideoFile(e.target?.result as string);
        setResults([]); // Réinitialise les résultats précédents lors du chargement d'une nouvelle vidéo.
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  /**
   * Lance l'analyse de la vidéo en appelant le service Gemini.
   * Met à jour l'état de l'interface pour refléter le chargement et les résultats.
   */
  const handleAnalyze = async () => {
    if (!videoFile) return;
    
    setIsAnalyzing(true);
    setError(null);
    
    try {
      // Appel asynchrone au service d'analyse.
      const analysis = await analyzeVideoContent(videoFile);
      setResults(analysis);
    } catch (err) {
      setError("Erreur lors de l'analyse du flux vidéo. Vérifiez votre connexion.");
      console.error(err); // Log l'erreur pour le débogage.
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* En-tête de la section de démonstration. */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-3xl font-bold text-[#0f172a] dark:text-white">Exécution & Test</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Chargez un clip pour une décomposition temporelle complète.</p>
        </div>
        
        {/* Bouton pour déclencher l'ouverture de la fenêtre de sélection de fichier. */}
        <button 
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all text-sm font-bold shadow-md shadow-indigo-600/20 active:scale-95 whitespace-nowrap"
        >
          <Upload size={16} />
          Uploader votre Vidéo (MP4)
        </button>
        {/* Input de fichier caché, contrôlé par la référence. */}
        <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept="video/mp4" className="hidden" />
      </div>

      {/* Affiche une alerte en cas d'erreur. */}
      {error && (
        <div className="bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 p-4 rounded-xl flex items-center gap-3 text-sm font-bold border border-red-100 dark:border-red-500/20">
          <AlertCircle size={18} />
          {error}
        </div>
      )}

      {/* Grille principale pour le lecteur vidéo et les résultats. */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Colonne du lecteur vidéo. */}
        <div className="lg:col-span-7">
          <div className="aspect-video bg-[#0f172a] rounded-2xl overflow-hidden shadow-2xl flex items-center justify-center relative border border-white/5 sticky top-8">
            {videoFile ? (
              <video src={videoFile} controls className="w-full h-full object-contain" />
            ) : (
              // Placeholder si aucune vidéo n'est chargée.
              <div className="text-slate-500 flex flex-col items-center gap-4">
                <Video size={48} strokeWidth={1} />
                <span className="text-sm font-medium">En attente d'un flux vidéo...</span>
              </div>
            )}
          </div>
          
          <div className="mt-6">
             {/* Bouton pour lancer l'analyse, désactivé si aucune vidéo n'est chargée ou si une analyse est en cours. */}
             <button
              onClick={handleAnalyze}
              disabled={!videoFile || isAnalyzing}
              className={`w-full flex items-center justify-center gap-3 py-4 rounded-xl font-bold transition-all shadow-lg ${
                !videoFile || isAnalyzing 
                  ? 'bg-slate-100 dark:bg-white/5 text-slate-400 cursor-not-allowed border border-slate-200 dark:border-white/5' 
                  : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-600/20 active:scale-[0.98]'
              }`}
            >
              {isAnalyzing ? <Loader2 size={18} className="animate-spin" /> : <Play size={18} fill="currentColor" />}
              {isAnalyzing ? "Analyse Chronologique en cours..." : "Lancer l'Analyse Temporelle"}
            </button>
          </div>
        </div>

        {/* Colonne pour afficher les résultats de l'analyse. */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/10 rounded-2xl p-6 shadow-sm flex flex-col min-h-[500px]">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-sm font-bold text-[#0f172a] dark:text-white flex items-center gap-2">
                <BarChart2 size={18} className="text-indigo-600" />
                Détails des Actions
              </h3>
              {results.length > 0 && (
                <span className="text-[10px] font-black bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-300 px-2 py-1 rounded">
                  {results.length} SEGMENTS TROUVÉS
                </span>
              )}
            </div>

            {results.length > 0 ? (
              <div className="flex-1 space-y-6 animate-in fade-in duration-500 overflow-y-auto max-h-[600px] pr-2">
                {/* Graphique à barres pour visualiser rapidement la confiance des prédictions. */}
                <div className="h-40 shrink-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={results} layout="vertical" margin={{ left: -20, right: 10 }}>
                      <XAxis type="number" domain={[0, 1]} hide />
                      <YAxis dataKey="label" type="category" width={80} tick={{ fontSize: 9, fontWeight: 700, fill: isDarkMode ? '#94a3b8' : '#64748b' }} axisLine={false} tickLine={false} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#0f172a', borderRadius: '8px', border: 'none', color: '#fff' }}
                        itemStyle={{ color: '#818cf8', fontWeight: 'bold' }}
                      />
                      <Bar dataKey="confidence" radius={[0, 4, 4, 0]} barSize={12}>
                        {results.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={index === 0 ? '#4f46e5' : '#6366f1'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Liste détaillée des segments d'activité détectés. */}
                <div className="space-y-4">
                  {results.map((res, i) => (
                    <div key={i} className="p-4 bg-slate-50 dark:bg-white/5 rounded-xl border border-slate-100 dark:border-white/10 hover:border-indigo-500/30 transition-all group">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2">
                           <span className="w-6 h-6 rounded-full bg-indigo-600 text-white text-[10px] flex items-center justify-center font-bold">
                             {i + 1}
                           </span>
                           <h4 className="font-bold text-sm text-slate-900 dark:text-white uppercase tracking-tight">{res.label}</h4>
                        </div>
                        <span className="text-sm font-black text-indigo-600 dark:text-indigo-400">
                          {(res.confidence * 100).toFixed(0)}%
                        </span>
                      </div>
                      
                      <div className="flex flex-wrap gap-4 mb-3">
                        <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 uppercase">
                          <Clock size={12} className="text-indigo-500" />
                          Fenêtre: <span className="text-slate-900 dark:text-slate-200">{res.timestamp}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 uppercase">
                          <Info size={12} className="text-indigo-500" />
                          Source: <span className="text-slate-900 dark:text-slate-200">Kinetics-400</span>
                        </div>
                      </div>

                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed bg-white dark:bg-black/20 p-2 rounded-lg border border-slate-100 dark:border-white/5">
                        {res.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              // Placeholder si aucun résultat n'est disponible.
              <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4 px-4 opacity-40">
                <ActivityIcon className="w-12 h-12 text-slate-300 dark:text-slate-700" />
                <p className="text-[11px] font-bold text-slate-400 leading-relaxed uppercase tracking-wider max-w-[200px]">
                  Les données d'analyse apparaîtront ici après traitement.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      
    </div>
  );
};

// Composant SVG simple pour une icône d'activité, utilisé dans le placeholder.
const ActivityIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
  </svg>
);

export default DemoView;
