import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Trophy, RefreshCw } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const BASE_SPEED = 150;

export const SnakeGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);

  const generateFood = useCallback((currentSnake: {x: number, y: number}[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE)
      };
      const isColliding = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!isColliding) break;
    }
    return newFood;
  }, []);

  const moveSnake = useCallback(() => {
    if (gameOver || !gameStarted) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE
      };

      // Check collision with self
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameOver, gameStarted, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': case 'w': if (direction.y === 0) setDirection({ x: 0, y: -1 }); break;
        case 'ArrowDown': case 's': if (direction.y === 0) setDirection({ x: 0, y: 1 }); break;
        case 'ArrowLeft': case 'a': if (direction.x === 0) setDirection({ x: -1, y: 0 }); break;
        case 'ArrowRight': case 'd': if (direction.x === 0) setDirection({ x: 1, y: 0 }); break;
      }
      if (!gameStarted && ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd'].includes(e.key)) {
        setGameStarted(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction, gameStarted]);

  useEffect(() => {
    const speed = Math.max(80, BASE_SPEED - Math.floor(score / 50) * 10);
    const interval = setInterval(moveSnake, speed);
    return () => clearInterval(interval);
  }, [moveSnake, score]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Clear
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Grid (subtle)
    ctx.strokeStyle = 'rgba(34, 211, 238, 0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(canvas.width, i * cellSize);
      ctx.stroke();
    }

    // Food
    ctx.fillStyle = '#d946ef'; // theme-fuchsia
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#d946ef';
    ctx.beginPath();
    ctx.arc(
      food.x * cellSize + cellSize / 2,
      food.y * cellSize + cellSize / 2,
      cellSize / 3,
      0,
      Math.PI * 2
    );
    ctx.fill();
    ctx.shadowBlur = 0;

    // Snake
    snake.forEach((segment, index) => {
      ctx.fillStyle = index === 0 ? '#22d3ee' : '#0ea5e9'; // theme-cyan variants
      ctx.shadowBlur = index === 0 ? 20 : 0;
      ctx.shadowColor = '#22d3ee';
      
      const padding = 2;
      ctx.fillRect(
        segment.x * cellSize + padding,
        segment.y * cellSize + padding,
        cellSize - padding * 2,
        cellSize - padding * 2
      );
    });
    ctx.shadowBlur = 0;

  }, [snake, food]);

  const resetGame = () => {
    if (score > highScore) setHighScore(score);
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setGameOver(false);
    setScore(0);
    setGameStarted(false);
  };

  return (
    <div className="flex-1 flex flex-col gap-4 min-h-0">
      <div className="relative flex-1 bg-black rounded-2xl border border-theme-cyan/30 shadow-[0_0_50px_rgba(34,211,238,0.1)] overflow-hidden">
        <canvas
          ref={canvasRef}
          width={800}
          height={600}
          className="w-full h-full object-contain"
        />

        {/* HUD Overlay */}
        <div className="absolute top-6 left-6 flex gap-4 z-10">
          <div className="bg-black/60 backdrop-blur-md border border-white/10 px-6 py-3 rounded-xl shadow-2xl">
             <span className="text-[10px] text-gray-500 uppercase font-black block tracking-widest mb-1">Current Sync</span>
             <span className="text-2xl font-mono text-theme-cyan font-black drop-shadow-neon-cyan">
               {score.toString().padStart(5, '0')}
             </span>
          </div>
          <div className="bg-black/60 backdrop-blur-md border border-white/10 px-6 py-3 rounded-xl shadow-2xl">
             <span className="text-[10px] text-gray-500 uppercase font-black block tracking-widest mb-1">Peak Stats</span>
             <span className="text-2xl font-mono text-theme-fuchsia font-black drop-shadow-neon-fuchsia">
               {highScore.toString().padStart(5, '0')}
             </span>
          </div>
        </div>

        {!gameStarted && !gameOver && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm z-20">
            <h2 className="font-display text-2xl text-white font-black tracking-widest italic text-gradient mb-4 animate-pulse">CONNECTING NEURAL LINK...</h2>
            <p className="text-gray-400 text-[10px] font-mono tracking-[0.4em] uppercase">Press WASD to Initiate</p>
          </div>
        )}

        {gameOver && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-xl z-30 p-12">
            <div className="text-center max-w-sm">
              <h2 className="font-display text-4xl text-theme-fuchsia font-black italic tracking-tighter mb-4 drop-shadow-neon-fuchsia">CORE_TERMINATED</h2>
              <div className="p-px bg-gradient-to-r from-transparent via-white/20 to-transparent my-6"></div>
              <div className="flex justify-between mb-8 px-4">
                <div className="text-left">
                  <p className="text-[10px] text-gray-500 uppercase font-bold mb-1">Final Score</p>
                  <p className="text-2xl font-mono text-white font-black">{score}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-gray-500 uppercase font-bold mb-1">Efficiency</p>
                  <p className="text-2xl font-mono text-theme-cyan font-black">{Math.floor(score * 1.2)}%</p>
                </div>
              </div>
              <button
                onClick={resetGame}
                className="w-full bg-white text-black font-display font-black italic tracking-widest px-8 py-4 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.3)]"
              >
                REBOOT SYSTEM
              </button>
            </div>
          </div>
        )}

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-white/20 tracking-[0.6em] uppercase font-black pointer-events-none">
          Autonomous Rhythm Protocol v2.0
        </div>
      </div>
    </div>
  );
};
