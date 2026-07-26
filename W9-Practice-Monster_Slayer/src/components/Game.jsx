import React from "react";
import Entity from "./Entity";
import Log from "./Log";
import GameOver from "./GameOver";

// ----------------------------------------------------------------------------------------------------------
// HELPER FUNCTIONS
// ----------------------------------------------------------------------------------------------------------

// Generate a random values in the range {min, max}
function getRandomValue(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

// Create an attack log
function createLogAttack(isPlayer, damage) {
  return {
    isPlayer: isPlayer,
    isDamage: true,
    value: damage,
  };
}

// Create a healing log
function createLogHeal(healing) {
  return {
    isPlayer: true,
    isDamage: false,
    value: healing,
  };
}

function Game() {
  // ----------------------------------------------------------------------------------------------------------
  // STATES & VARIABLES
  // ----------------------------------------------------------------------------------------------------------
  const [playerLife, setPlayerLife] = React.useState(100);
  const [monsterLife, setMonsterLife] = React.useState(100);
  const [logs, setLogs] = React.useState([]);
  const [round, setRound] = React.useState(0);
  const [turnsSinceSpecial, setTurnsSinceSpecial] = React.useState(0);

  const isGameOver = playerLife === 0 || monsterLife === 0;
  const isSpecialAvailable = turnsSinceSpecial >= 3;

  // ----------------------------------------------------------------------------------------------------------
  // BUTTONS EVENT FUNCTIONS
  // ----------------------------------------------------------------------------------------------------------
  const attackPlayer = () => {
    const damage = getRandomValue(8, 15);
    setPlayerLife((hp) => Math.max(hp - damage, 0));
    setLogs((log) => [...log, createLogAttack(false, damage)]);
  };

  const handleAttack = () => {
    const damage = getRandomValue(5, 12);
    const updatedMonsterLife = Math.max(monsterLife - damage, 0);

    setMonsterLife(updatedMonsterLife);
    setLogs((log) => [...log, createLogAttack(true, damage)]);
    setRound((round) => round + 1);
    setTurnsSinceSpecial((turns) => turns + 1);

    if (updatedMonsterLife > 0) {
      attackPlayer();
    }
  };

  const handleSpecialAttack = () => {
    const damage = getRandomValue(8, 25);
    const updatedMonsterLife = Math.max(monsterLife - damage, 0);

    setMonsterLife(updatedMonsterLife);
    setLogs((log) => [...log, createLogAttack(true, damage)]);
    setRound((round) => round + 1);
    setTurnsSinceSpecial(0);

    if (updatedMonsterLife > 0) {
      attackPlayer();
    }
  };

  const handleHeal = () => {
    const healing = getRandomValue(8, 15);
    setPlayerLife((hp) => Math.min(hp + healing, 100));
    setLogs((log) => [...log, createLogHeal(healing)]);
    setRound((round) => round + 1);
    setTurnsSinceSpecial((turns) => turns + 1);

    attackPlayer();
  };

  const handleSelfKill = () => {
    setPlayerLife(0);
    setLogs((log) => [...log, createLogAttack(true, playerLife)]);
    setRound((round) => round + 1);
    setTurnsSinceSpecial((turns) => turns + 1);
  };

  // ----------------------------------------------------------------------------------------------------------
  // JSX FUNCTIONS
  // ----------------------------------------------------------------------------------------------------------
  function showGameResult() {
    if (!isGameOver) {
      return null;
    }

    let title = "You lost!";
    if (playerLife === 0 && monsterLife === 0) {
      title = "It's a draw!";
    } else if (monsterLife === 0) {
      title = "You won!";
    }

    return <GameOver title={title} restartGame={restartGame} />;
  }

  function showControls() { 
    if (isGameOver) {
      return null;
    }

    return (
      <section id="controls">
        <button onClick={handleAttack}>ATTACK</button>
        <button onClick={handleSpecialAttack} disabled={!isSpecialAvailable}>
          SPECIAL !
        </button>
        <button onClick={handleHeal}>HEAL</button>
        <button onClick={handleSelfKill}>KILL YOURSELF</button>
      </section>
    );
  }

  function restartGame() {
    setPlayerLife(100);
    setMonsterLife(100);
    setLogs([]);
    setRound(0);
    setTurnsSinceSpecial(0);
  }

  // ----------------------------------------------------------------------------------------------------------
  // MAIN  TEMPLATE
  // ----------------------------------------------------------------------------------------------------------
  return (
    <>
      <Entity name="Monster" life={monsterLife} />
      <Entity name="Player" life={playerLife} />

      {showGameResult()}
      {showControls()}
      <Log logs={logs} />
    </>
  );
}

export default Game;
