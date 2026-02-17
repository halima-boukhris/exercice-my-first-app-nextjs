"use client"; // 1. Obligatoire pour un composant de type Client, pour utiliser le State et le useEffect

import { useState, useEffect } from "react"; // 2. On importe les outils directement 
import Link from "next/link";

export default function TimerPage() {
  const [count, setCount] = useState(10); // On créé une variable 'count' pour que le compte à rebours commence à 10 secondes

  useEffect(() => { //on lance le compte à rebours au chargement de la page
    // Si le compteur arrive à 0, on s'arrête
    if (count <= 0) return;

    // On crée un intervalle qui diminue le chiffre toutes les secondes
    const timer = setInterval(() => {
      setCount((prev) => prev - 1);
    }, 1000);

    // Nettoyage du timer si on quitte la page
    return () => clearInterval(timer); 
  }, [count]); //le useEffect se relance chaque fois que 'count' change

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 dark:bg-black font-sans">
      <main className="flex flex-col items-center gap-8 bg-white p-12 rounded-2xl shadow-sm dark:bg-zinc-900">
        <h1 className="text-2xl font-bold text-black dark:text-white">
          Compte à rebours
        </h1>
        
        <div className="text-6xl font-mono font-bold text-pink-600">
          {count > 0 ? count : "BOOM ! 🎉"} {/* condition (comme if/else) qui dit : est-ce que le compteur est encore positif ? 
          Si oui, affiche le chiffre suivant. Si non, affiche 'BOOM ! 🎉'.  */}
        </div>

        {/*lien pour revenir à la page/route d'accueil*/}
        <Link 
          href="/" 
          className="text-sm text-zinc-500 hover:underline mt-4"
        >
          ← Retour à l'accueil
        </Link>
      </main>
    </div>
  );
}