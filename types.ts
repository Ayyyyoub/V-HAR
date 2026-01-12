
// types.ts

// Définit la structure d'un résultat de classification d'activité.
// Utilisé pour typer les données retournées par le modèle d'analyse vidéo.
export interface ActivityResult {
  // Le nom de l'activité détectée (ex: "course à pied").
  label: string;
  // Le score de confiance de la prédiction, généralement entre 0 et 1.
  confidence: number;
  // Une description textuelle de l'activité.
  description: string;
  // L'horodatage de la détection au format ISO.
  timestamp: string;
}

// Définit les métriques de performance globales du modèle de classification.
export interface ProjectStats {
  // Précision globale du modèle sur l'ensemble des classes.
  accuracy: number;
  // Score F1, une moyenne harmonique de la précision et du rappel.
  f1Score: number;
  // Précision : TP / (TP + FP). Mesure la pertinence des prédictions positives.
  precision: number;
  // Rappel (Recall) : TP / (TP + FN). Mesure la capacité du modèle à trouver toutes les instances positives.
  recall: number;
}

// Type pour gérer les différents états d'affichage de l'interface utilisateur principale.
// 'home': Page d'accueil/dashboard.
// 'demo': Vue de la démonstration en direct.
// 'guide': Section de la documentation ou du guide.
export type ViewState = 'home' | 'demo' | 'guide';
