import React, { useEffect, useState } from "react";
import { db } from "./firebase";
import { doc, onSnapshot } from "firebase/firestore";

export default function App() {
  const [game, setGame] = useState(null);

  useEffect(() => {
    // ✅ Updated to match your Firestore structure:
    const docRef = doc(db, "multiplayer_games", "13WV32");

    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        setGame(docSnap.data());
      } else {
        console.warn("Document not found!");
      }
    });

    return () => unsubscribe();
  }, []);

  if (!game) return <p>Loading...</p>;

  return (
    <div style={{ fontFamily: "Arial", padding: "20px" }}>
      <h2>🎮 Game ID: {game.gameId}</h2>
      <p>📁 Category: {game.category}</p>
      <p>👤 Host ID: {game.hostId}</p>
      <p>🔢 Round: {game.currentRound} / {game.maxRounds}</p>
      <p>🕒 Status: {game.status}</p>
      <h3>Players</h3>
      <ul>
        {game.players &&
          Object.entries(game.players).map(([id, player]) => (
            <li key={id}>
              {id}: {player.name} (Score: {player.score})
            </li>
          ))}
      </ul>
      <p>🏆 Winner: {game.winner ?? "TBD"}</p>
    </div>
  );
}