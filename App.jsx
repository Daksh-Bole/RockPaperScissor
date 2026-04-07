import React, { useState } from "react";

function App() {
  const [userChoice, setUserChoice] = useState("");
  const [computerChoice, setComputerChoice] = useState("");
  const [userScore, setUserScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);
  const [rounds, setRounds] = useState(0);
  const getComputerChoice = () => {
    const num = Math.floor(Math.random() * 3);
    if (num === 0) return "stone";
    if (num === 1) return "paper";
    return "scissors";
  };
  const playGame = (user) => {
    const computer = getComputerChoice();
    setUserChoice(user);
    setComputerChoice(computer);
    setRounds(rounds + 1);
    if (user === computer) return;
    if (
      (user === "stone" && computer === "scissors") ||
      (user === "paper" && computer === "stone") ||
      (user === "scissors" && computer === "paper")
    ) {
      setUserScore(userScore + 1);
    } else {
      setComputerScore(computerScore + 1);
    }
  };
  const resetGame = () => {
    setUserChoice("");
    setComputerChoice("");
    setUserScore(0);
    setComputerScore(0);
    setRounds(0);
  };
  return (
    <div style={styles.container}>
      <h1>Rock paper Scissors</h1>
      <h2>Start the Game</h2>
      <div style={styles.players}>
        <h2>You : {userChoice}</h2>
        <h2>Computer : {computerChoice}</h2>
      </div>
      <h2>{userScore} : {computerScore}</h2>
      <div style={styles.buttons}>
        <button onClick={() => playGame("stone")}>🪨</button>
        <button onClick={() => playGame("paper")}>📄</button>
        <button onClick={() => playGame("scissors")}>✂️</button>
      </div>
      <button style={styles.reset} onClick={resetGame}>
        Reset
      </button>
      <h3>Rounds : {rounds}</h3>
    </div>
  );
}
const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
    fontFamily: "serif",
  },
  players: {
    display: "flex",
    justifyContent: "space-around",
    marginTop: "40px",
  },
  buttons: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginTop: "40px",
  },
  reset: {
    marginTop: "20px",
    padding: "10px 30px",
    fontSize: "18px",
  },
};

export default App;
