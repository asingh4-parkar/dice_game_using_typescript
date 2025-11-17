import { useState } from 'react'
import Home from "./Components/Home.tsx"
import NumberSelector from './Components/NumberSelector'
import Dice from "./Components/Dice"
import ScoreBoard from './Components/Scoreboard';
import Controls from './Components/Controls.tsx'

function App() {
  const [isGameStarted, setIsGameSatarted] = useState(false);
  const [selectedNumber, setSelectedNumber] = useState<number | null>(null);
  const [diceFace, setDiceFace] = useState<number | null>(null);
  const [score, setScore] = useState<number>(0);
  const [message, setMessage] = useState<"correct" | "wrong" | null>(null);


  function rollDice() {
    if(selectedNumber === null) return;
    const roll = Math.floor(Math.random() * 6) + 1;
    const isCorrect = roll === selectedNumber;
    setDiceFace(roll);
    setScore(prev => (roll === selectedNumber ? prev + 1 : prev - 1));
    setSelectedNumber(null);
    setMessage(isCorrect ? "correct" : "wrong");
    setTimeout(() => setMessage(null), 2500)
  };

  function resetGame() {
    setSelectedNumber(null);
    setDiceFace(null);
    setScore(0);
    //setMessage(null);
  }
  return (
    <div > {!isGameStarted ? (<Home start={() => setIsGameSatarted(true)} />) : (
      <div className="flex flex-col items-center justify-between min-h-screen bg-gray-100 p-6">
        <div className='flex flex-col items-center text-center'>
          <h1 className='text-4xl font-extrabold mb-6 drop-shadow-lg text-purple-500'>Thrilling Dice Game</h1>
          <div className={`text-2xl md:text-3xl font-semibold mb-4 transition-all duration-500 ${message === "correct" ? "text-green-500 animate-bounce" : message === "wrong" ? "text-red-500 animate-pulse" : "text-gray-500"}`}>{message ? (message === "correct" ? "You Got It +1" : "Better Luck Next Time -1") : "Try This Exciting Game"}</div>
          <ScoreBoard score={score} />
          <NumberSelector selected={selectedNumber} onSelect={setSelectedNumber} />
        </div>
        <Dice face={diceFace} />
        <Controls onRoll={rollDice} onReset={resetGame} disabled={selectedNumber === null} />
        <button className='bg-red-300 hover:bg-red-700 text-white font-bold rounded-full shadow-lg py-3 px-6 transition-transform duration-300 ease-in-out transform hover:scale-110' onClick={() => { resetGame(); setIsGameSatarted(false); }}>Home</button>
      </div>
    )};
    </div>
  )
}

export default App
