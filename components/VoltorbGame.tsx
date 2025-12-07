'use client';

import { useState, useEffect, Fragment } from 'react'; // <--- Fragment añadido
import { Button } from '@/components/ui/button';
import { Brain, Trophy, Bomb, X, RotateCcw } from 'lucide-react';
import Link from 'next/link';

// --- TIPOS ---
interface Cell {
  value: number; // 0 (Bomba), 1, 2, 3
  isRevealed: boolean;
  isMemo: boolean; // Modo notas
}

type LevelConfig = {
  voltorbs: number;
  twos: number;
  threes: number;
};

// Configuración de niveles
const LEVELS: Record<number, LevelConfig> = {
  1: { voltorbs: 6, twos: 3, threes: 1 },
  2: { voltorbs: 7, twos: 4, threes: 2 },
  3: { voltorbs: 8, twos: 5, threes: 3 },
  4: { voltorbs: 8, twos: 6, threes: 4 },
  5: { voltorbs: 10, twos: 7, threes: 5 },
  6: { voltorbs: 10, twos: 8, threes: 6 },
  7: { voltorbs: 10, twos: 9, threes: 7 },
  8: { voltorbs: 13, twos: 10, threes: 8 }
};

export default function VoltorbGame() {
  const [grid, setGrid] = useState<Cell[][]>([]);
  const [level, setLevel] = useState(1);
  const [currentPoints, setCurrentPoints] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [isMemoMode, setIsMemoMode] = useState(false);
  const [gameState, setGameState] = useState<'playing' | 'won' | 'lost'>('playing');
  const [size] = useState(5);

  useEffect(() => {
    startLevel(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const startLevel = (lvl: number) => {
    const safeLevel = Math.max(1, Math.min(lvl, 8));
    const config = LEVELS[safeLevel];
    
    // Crear grilla vacía
    const newGrid: Cell[][] = Array(size).fill(null).map(() =>
      Array(size).fill(null).map(() => ({ value: 1, isRevealed: false, isMemo: false }))
    );

    // Coordenadas aleatorias
    const coords: [number, number][] = [];
    for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) coords.push([r, c]);
    coords.sort(() => Math.random() - 0.5);

    // Colocar Valores
    const place = (count: number, val: number) => {
      for (let i = 0; i < count; i++) {
        const coord = coords.pop();
        if (coord) newGrid[coord[0]][coord[1]].value = val;
      }
    };

    place(config.voltorbs, 0);
    place(config.twos, 2);
    place(config.threes, 3);

    setGrid(newGrid);
    setLevel(safeLevel);
    setCurrentPoints(0);
    setGameState('playing');
  };

  const handleTileClick = (r: number, c: number) => {
    if (gameState !== 'playing' || grid[r][c].isRevealed) return;

    const newGrid = [...grid];
    const cell = { ...newGrid[r][c] };

    // MODO MEMO
    if (isMemoMode) {
      cell.isMemo = !cell.isMemo;
      newGrid[r][c] = cell;
      setGrid(newGrid);
      return;
    }

    // MODO JUEGO
    cell.isRevealed = true;
    cell.isMemo = false;
    newGrid[r][c] = cell;
    setGrid(newGrid);

    if (cell.value === 0) {
      setGameState('lost');
      revealAll(newGrid);
    } else {
      const newPoints = currentPoints === 0 ? cell.value : currentPoints * cell.value;
      setCurrentPoints(newPoints);
      checkWin(newGrid);
    }
  };

  const checkWin = (currentGrid: Cell[][]) => {
    let allFound = true;
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const cell = currentGrid[r][c];
        if ((cell.value === 2 || cell.value === 3) && !cell.isRevealed) {
          allFound = false;
        }
      }
    }

    if (allFound) {
      setGameState('won');
      setTotalScore(prev => prev + (currentPoints === 0 ? 1 : currentPoints));
    }
  };

  const revealAll = (currentGrid: Cell[][]) => {
    const revealedGrid = currentGrid.map(row => row.map(cell => ({ ...cell, isRevealed: true })));
    setGrid(revealedGrid);
  };

  const getRowHint = (rowIdx: number) => {
    if (!grid[rowIdx]) return { sum: 0, bombs: 0 };
    return {
      sum: grid[rowIdx].reduce((acc, cell) => acc + cell.value, 0),
      bombs: grid[rowIdx].filter(cell => cell.value === 0).length
    };
  };

  const getColHint = (colIdx: number) => {
    if (grid.length === 0) return { sum: 0, bombs: 0 };
    let sum = 0, bombs = 0;
    for (let r = 0; r < size; r++) {
      sum += grid[r][colIdx].value;
      if (grid[r][colIdx].value === 0) bombs++;
    }
    return { sum, bombs };
  };

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-4xl mx-auto p-2 md:p-6 select-none">
      
      {/* HEADER ESTADÍSTICAS */}
      <div className="grid grid-cols-3 gap-2 md:gap-6 w-full mb-8 font-pixel text-xs md:text-sm uppercase tracking-widest">
        <div className="bg-black border-2 border-gray-700 p-3 md:p-4 text-center shadow-retro flex flex-col justify-between h-20 md:h-24">
          <span className="text-gray-500 text-[10px]">NIVEL</span>
          <span className="text-2xl md:text-4xl text-white">{level}</span>
        </div>
        <div className="bg-black border-2 border-gray-700 p-3 md:p-4 text-center shadow-retro flex flex-col justify-between h-20 md:h-24">
          <span className="text-gray-500 text-[10px]">TOTAL</span>
          <span className="text-2xl md:text-4xl text-primary">{totalScore}</span>
        </div>
        <div className="bg-black border-2 border-gray-700 p-3 md:p-4 text-center shadow-retro flex flex-col justify-between h-20 md:h-24 relative overflow-hidden group">
          <span className="text-gray-500 text-[10px]">COINS</span>
          <span className={`text-2xl md:text-4xl ${currentPoints === 0 ? 'text-gray-600' : 'text-green-400'}`}>
            {currentPoints || 0}
          </span>
          {gameState === 'lost' && (
            <div className="absolute inset-0 bg-red-600 flex items-center justify-center text-black font-bold animate-pulse">
              0
            </div>
          )}
        </div>
      </div>

      {/* --- TABLERO (NEGRO/GRIS) --- */}
      <div className="relative bg-[#1a1b26] p-4 md:p-6 border-4 border-gray-800 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.5)]">
        
        <div className="grid grid-cols-6 gap-2 md:gap-3">
          
          {grid.map((row, r) => (
            <Fragment key={r}>
              {row.map((cell, c) => (
                <button
                  key={`${r}-${c}`}
                  onClick={() => handleTileClick(r, c)}
                  disabled={gameState !== 'playing' && !cell.isRevealed}
                  className={`
                    w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 
                    flex items-center justify-center 
                    text-xl md:text-2xl font-pixel font-bold 
                    transition-all duration-150 
                    border-b-4 active:border-b-0 active:translate-y-1
                    rounded-none 
                    
                    /* ESTILOS OSCUROS */
                    ${cell.isRevealed 
                      ? cell.value === 0 
                        ? 'bg-red-600 border-red-800 text-white' 
                        : 'bg-[#0f0f13] border-gray-800 text-gray-300 cursor-default'
                      : cell.isMemo 
                        ? 'bg-yellow-600 border-yellow-800 text-yellow-200'
                        : 'bg-[#2e3440] border-[#1a1e26] hover:bg-[#3b4252] text-transparent hover:border-primary/50'
                    }
                  `}
                >
                  {cell.isRevealed ? (
                    cell.value === 0 ? <Bomb size={24} /> : cell.value
                  ) : (
                    cell.isMemo ? <span className="text-xs md:text-sm opacity-50">?</span> : ''
                  )}
                </button>
              ))}
              
              {/* PISTA FILA (ROJO) */}
              <div className="w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-[#c0594d] border-b-4 border-[#8f4036] flex flex-col items-center justify-center text-white rounded-none">
                <span className="font-bold text-sm md:text-lg leading-none mb-1">{getRowHint(r).sum}</span>
                <div className="flex items-center gap-1 opacity-80 text-[10px] md:text-xs">
                  <Bomb size={10} />
                  <span>{getRowHint(r).bombs}</span>
                </div>
              </div>
            </Fragment>
          ))}

          {/* PISTAS COLUMNA (VERDE) */}
          {Array(size).fill(0).map((_, c) => (
            <div key={`col-hint-${c}`} className="w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-[#529e72] border-b-4 border-[#3a7553] flex flex-col items-center justify-center text-white rounded-none">
                <span className="font-bold text-sm md:text-lg leading-none mb-1">{getColHint(c).sum}</span>
                <div className="flex items-center gap-1 opacity-80 text-[10px] md:text-xs">
                  <Bomb size={10} />
                  <span>{getColHint(c).bombs}</span>
                </div>
            </div>
          ))}

          {/* ESQUINA VACÍA */}
          <div className="opacity-0 pointer-events-none"></div>

        </div>

        {/* --- OVERLAY RESULTADO (SOLO 1 BOTÓN) --- */}
        {gameState !== 'playing' && (
          <div className="absolute inset-0 bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center z-50 animate-in fade-in zoom-in duration-300 p-4 text-center">
            
            <h2 className={`font-pixel text-2xl md:text-4xl mb-2 ${gameState === 'won' ? 'text-primary drop-shadow-[0_4px_0_rgba(255,204,0,0.5)]' : 'text-red-500 drop-shadow-[0_4px_0_rgba(180,0,0,0.5)]'}`}>
              {gameState === 'won' ? '¡NIVEL COMPLETADO!' : '¡HAS PERDIDO!'}
            </h2>
            
            <p className="font-mono text-gray-400 mb-8 text-xs md:text-sm">
              {gameState === 'won' ? '¡Has conseguido todas las monedas!' : 'Voltorb ha explotado...'}
            </p>

            <Button 
              onClick={() => {
                if (gameState === 'won') {
                  startLevel(level + 1);
                } else {
                  const nextLvl = level > 1 ? level : 1; 
                  startLevel(nextLvl);
                }
              }}
              size="lg"
              className="bg-white text-black hover:bg-primary hover:scale-105 font-pixel text-xs md:text-sm border-2 border-transparent hover:border-black transition-all px-8 py-6 rounded-none shadow-[4px_4px_0px_0px_#ffffff]"
            >
              {gameState === 'won' ? (
                <><Trophy className="mr-2 h-4 w-4" /> SIGUIENTE NIVEL ({level + 1})</>
              ) : (
                <><RotateCcw className="mr-2 h-4 w-4" /> REINTENTAR NIVEL {level}</>
              )}
            </Button>
          </div>
        )}
      </div>

      {/* CONTROLES */}
      <div className="flex flex-col md:flex-row justify-between w-full mt-8 gap-4">
        <Button 
          onClick={() => setIsMemoMode(!isMemoMode)}
          className={`
            flex-1 font-pixel text-xs h-14 border-4 rounded-none transition-all
            ${isMemoMode 
              ? 'bg-yellow-500 text-black border-yellow-700 translate-y-1' 
              : 'bg-gray-800 text-gray-400 border-gray-600 hover:bg-gray-700 hover:text-white'
            }
          `}
        >
          <Brain className="mr-2 h-5 w-5" />
          {isMemoMode ? 'MODO NOTAS: ACTIVADO' : 'ACTIVAR MODO NOTAS'}
        </Button>
        
        <Link href="/" className="flex-1">
            <Button variant="ghost" className="w-full h-14 border-4 border-red-900/50 hover:bg-red-900/20 hover:border-red-500 text-red-400 hover:text-red-200 font-pixel text-xs rounded-none">
              <X className="mr-2 h-5 w-5" /> SALIR DEL JUEGO
            </Button>
        </Link>
      </div>

    </div>
  );
}