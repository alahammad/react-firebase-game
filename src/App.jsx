import React, { useEffect, useState } from "react";
import { db } from "./firebase";
import { doc, onSnapshot } from "firebase/firestore";

export default function App() {
  const [game, setGame] = useState(null);

useEffect(() => {
  const unsub = onSnapshot(doc(db, "games", "13WV32"), (docSnap) => {
    console.log("docSnap.exists()", docSnap.exists());
    console.log("docSnap.data()", docSnap.data());

    if (docSnap.exists()) {
      setGame(docSnap.data());
    }
  });

  return () => unsub();
}, []);
  

  if (!game) return <p>Loading...</p>;

  return (
    <div style={{ fontFamily: "Arial", padding: "20px" }}>
      <h2>🎮 Game ID: {game.gameId}</h2>
      <p>📁 Category: {game.category}</p>
      <p>👤 Host ID: {game.hostId}</p>
      <p>🔢 Round: {game.currentRound} / {game.maxRounds}</p>
      <h3>Players</h3>
      <ul>
        {Object.entries(game.players || {}).map(([id, player]) => (
          <li key={id}>{player.name} - Score: {player.score}</li>
        ))}
      </ul>
    </div>
  );
}