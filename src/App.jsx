import React, { useEffect, useState } from "react";
import { db } from "./firebase";
import { doc, onSnapshot } from "firebase/firestore";

export default function App() {
  const [game, setGame] = useState(null);

  useEffect(() => {
    const docRef = doc(db, "multiplayer_games", "13WV32"); // EXACT path from your image

    const unsubscribe = onSnapshot(
      docRef,
      (docSnap) => {
        console.log("Connected to Firestore");
        console.log("Document exists:", docSnap.exists());

        if (docSnap.exists()) {
          console.log("Game data:", docSnap.data());
          setGame(docSnap.data());
        } else {
          console.warn("Document NOT FOUND: multiplayer_games/13WV32");
        }
      },
      (error) => {
        console.error("Firestore error:", error.message);
      }
    );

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
      <p>⏱ Timestamp: {game.timestamp}</p>
      <h3>Players</h3>
      {game.players ? (
        <ul>
          {Object.entries(game.players).map(([id, player]) => (
            <li key={id}>
              {id}: {player.name} (Score: {player.score})
            </li>
          ))}
        </ul>
      ) : (
        <p>No players yet.</p>
      )}
    </div>
  );
}