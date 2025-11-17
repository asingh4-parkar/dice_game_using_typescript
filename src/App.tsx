import { useState } from 'react'
import Header from './components/Header.tsx'
import Home from "./components/Home.tsx"
import NumberSelector from './components/NumberSelector.tsx'
import Dice from "./components/Dice.tsx"
import ScoreBoard from './components/Scoreboard.tsx';
import Controls from './components/Controls.tsx'
import Footer from './components/Footer.tsx'

function App() {
  const [isGameStarted, setIsGameStarted] = useState(false);
  const [selectedNumber, setSelectedNumber] = useState<number | null>(null);
  const [diceFace, setDiceFace] = useState<number | null>(null);
  const [score, setScore] = useState<number>(0);
  const [message, setMessage] = useState<"correct" | "wrong" | null>(null);


  function rollDice() {
    if (selectedNumber === null) return;
    const roll = Math.floor(Math.random() * 6) + 1;
    const isCorrect = roll === selectedNumber;
    setDiceFace(roll);
    setScore(prev => (roll === selectedNumber ? prev + 1 : prev - 1));
    setSelectedNumber(null);
    setMessage(isCorrect ? "correct" : "wrong");
    setTimeout(() => setMessage(null), 3500)
  };

  function resetGame() {
    setSelectedNumber(null);
    setDiceFace(null);
    setScore(0);
    //setMessage(null);
  }
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-300 via-gray-300 to-red-300">
      {!isGameStarted ? (
        <Home start={() => setIsGameStarted(true)} />
      ) : (
        <div className="flex flex-col items-center justify-between min-h-screen p-6"><Header onHomeClick={() => { resetGame(); setIsGameStarted(false); }} title="Thrilling Dice Game" />
          <div className="bg-white/20 backdrop-blur-lg rounded-3xl shadow-xl p-8 h-full max-w-2xl text-center border border-white items-center justify-between">
            <div className={`text-2xl md:text-3xl font-semibold mb-4 transition-all duration-500 ${message === "correct" ? "text-green-500 animate-bounce" : message === "wrong" ? "text-red-500 animate-pulse" : "text-gray-500"}`}>{message ? message === "correct" ? "You Got It +1" : "Better Luck Next Time -1" : "Try This Exciting Game"}</div>
            <ScoreBoard score={score} />
            <NumberSelector selected={selectedNumber} onSelect={setSelectedNumber} />
            <Dice face={diceFace} />
            <Controls onRoll={rollDice} onReset={resetGame} disabled={selectedNumber === null} />
          </div>
          <Footer/>
        </div>
        
      )}
    </div>
  );
}

export default App
