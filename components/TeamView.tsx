
import React from 'react';
import { Mail, GraduationCap, Github, Linkedin, Users } from 'lucide-react';

// Données statiques pour les membres de l'équipe.
// Chaque objet contient le nom, le rôle attribué et une couleur pour l'interface.
const team = [
  { name: 'EL GHIOUAN Ansam', role: 'Analyse & Dataset Management', color: 'from-blue-500 to-indigo-600' },
  { name: 'BENCHERAIK Abdessamad', role: 'Model Architecture & Training', color: 'from-purple-500 to-pink-600' },
  { name: 'EL GHIOUAN Israe', role: 'Documentation & Performance Evaluation', color: 'from-emerald-500 to-teal-600' },
  { name: 'MAGHNOUJ Ayoub', role: 'UI/UX & Deployment', color: 'from-orange-500 to-red-600' },
];

// Le composant TeamView affiche les membres de l'équipe du projet
// ainsi qu'un résumé du contexte du projet.
const TeamView: React.FC = () => {
  return (
    <div className="space-y-12 animate-in fade-in duration-500">
      {/* En-tête de la section Équipe. */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <h2 className="text-3xl font-bold text-slate-900">Notre Équipe</h2>
        <p className="text-slate-500">
          Ce projet synthétise nos travaux sur les réseaux spatio-temporels et la reconnaissance d'actions.
        </p>
      </div>

      {/* Grille affichant les cartes de chaque membre de l'équipe. */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {team.map((member, i) => {
          // Génère les initiales à partir du nom complet pour l'avatar.
          const initials = member.name.split(' ').map(n => n[0]).join('');
          return (
            <div key={i} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 group text-center">
              {/* Avatar avec initiales et dégradé de couleur spécifique au membre. */}
              <div className={`relative mb-6 mx-auto w-24 h-24 bg-gradient-to-br ${member.color} rounded-full flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300`}>
                <span className="text-white text-3xl font-black tracking-tighter">{initials}</span>
                <div className="absolute -bottom-1 -right-1 bg-white p-1.5 rounded-full shadow-md text-indigo-900">
                  <GraduationCap size={14} />
                </div>
              </div>
              <h3 className="font-bold text-slate-900 mb-1">{member.name}</h3>
              <p className="text-[10px] text-indigo-600 font-bold uppercase tracking-wider mb-6 h-8 flex items-center justify-center px-2">
                {member.role}
              </p>
              
              {/* Liens sociaux (factices ici, pourraient être rendus fonctionnels). */}
              <div className="flex justify-center gap-3">
                <button className="p-2 rounded-full bg-slate-50 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors">
                  <Mail size={16} />
                </button>
                <button className="p-2 rounded-full bg-slate-50 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors">
                  <Github size={16} />
                </button>
                <button className="p-2 rounded-full bg-slate-50 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors">
                  <Linkedin size={16} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Carte résumant le contexte et les mots-clés du projet. */}
      <div className="bg-indigo-900 rounded-3xl p-10 text-white relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <h3 className="text-2xl font-bold mb-4">Contexte du Projet</h3>
          <p className="text-indigo-200 leading-relaxed mb-6">
            Ce projet explore les limites de la vision artificielle dans la compréhension des actions humaines séquentielles à travers le dataset Kinetics-400.
          </p>
          <div className="flex flex-wrap gap-4 text-xs font-medium">
            <span className="px-3 py-1 bg-white/10 rounded-full border border-white/20">Vision par Ordinateur</span>
            <span className="px-3 py-1 bg-white/10 rounded-full border border-white/20">Deep Learning</span>
            <span className="px-3 py-1 bg-white/10 rounded-full border border-white/20">Projet 2025/2026</span>
          </div>
        </div>
        {/* Élément décoratif en arrière-plan. */}
        <Users className="absolute right-0 top-0 opacity-10 w-64 h-64 -mr-12 -mt-12" />
      </div>
    </div>
  );
};

export default TeamView;
