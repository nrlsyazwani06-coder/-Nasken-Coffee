import React, { useState } from 'react';
import {
  createInitialXOState,
  playAgainXO,
  playXOMove,
  PlayerMark,
  resetScoresXO,
} from '../utils/xoGameLogic';

interface XOGameSectionProps {
  onBackToSite: () => void;
}

function CupMarker({ player, size = 28 }: { player: PlayerMark; size?: number }) {
  if (player === 'P1') {
    return (
      <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
        <circle cx="18" cy="18" r="15" fill="#EDE4F5" stroke="#5B3A7D" strokeWidth="2" />
        <path d="M12 13 H24 L22.2 26 H13.8 Z" fill="#7D5BA6" />
        <rect x="11" y="11" width="14" height="3" rx="1.5" fill="#4B2E6B" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
      <circle cx="18" cy="18" r="15" fill="#F5DFD7" stroke="#6E281B" strokeWidth="2" />
      <ellipse cx="18" cy="18" rx="7.5" ry="10" fill="#6E281B" />
      <path d="M18 10 Q15 18 18 26" stroke="#F5DFD7" strokeWidth="1.8" fill="none" />
    </svg>
  );
}

export function XOGameSection({ onBackToSite }: XOGameSectionProps) {
  const [game, setGame] = useState(createInitialXOState);

  const statusText =
    game.winner === 'DRAW'
      ? "It's a tie! Ready for another round?"
      : game.winner === 'P1'
      ? 'Player 1 wins this round!'
      : game.winner === 'P2'
      ? 'Player 2 wins this round!'
      : game.currentTurn === 'P1'
      ? 'Player 1, your turn!'
      : 'Player 2, your turn!';

  return (
    <section
      aria-label="Nasken XO Café Challenge"
      className="max-w-[1160px] mx-auto px-5 md:px-8 py-12"
    >
      <div className="bg-[#EFE8DA] border border-[#D8CCB8] rounded-2xl p-6 sm:p-10 md:p-12 shadow-sm">
        <div className="mb-8">
          <p className="text-xs font-bold tracking-widest uppercase text-[#6D472F]">
            CAFÉ CORNER
          </p>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-[#1B130E] mt-1">
            Nasken XO Café Challenge
          </h1>
          <p className="text-sm text-[#4F3B2F] mt-2">
            Take a little coffee break and challenge your friend!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* 3x3 Board */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <div
              role="grid"
              aria-label="Nasken XO 3 by 3 board"
              className="grid grid-cols-3 gap-2 p-2.5 bg-[#352014] rounded-2xl w-full max-w-[300px] aspect-square"
            >
              {game.board.map((cell, idx) => {
                const isWinningCell = game.winningLine?.includes(idx) ?? false;
                const row = Math.floor(idx / 3) + 1;
                const col = (idx % 3) + 1;
                const cellStatus =
                  cell === 'P1' ? 'Player 1' : cell === 'P2' ? 'Player 2' : 'Empty';
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setGame((prev) => playXOMove(prev, idx))}
                    aria-label={`Row ${row} Column ${col}, ${cellStatus}`}
                    disabled={cell !== null || game.winner !== null}
                    className={`rounded-xl flex items-center justify-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E] ${
                      isWinningCell
                        ? 'bg-[#F5D68A]'
                        : 'bg-[#FAF7F2] hover:bg-[#F3EBDD] disabled:hover:bg-[#FAF7F2]'
                    }`}
                  >
                    {cell && <CupMarker player={cell} size={42} />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scoreboard & Controls */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div
                className={`rounded-xl p-5 border transition-colors ${
                  game.currentTurn === 'P1' && !game.winner
                    ? 'bg-[#E3C89C] border-[#B68E56]'
                    : 'bg-[#F7F3EA] border-[#D8CCB8]'
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-[#4B3629]">
                  <CupMarker player="P1" size={20} />
                  <span>PLAYER 1</span>
                </div>
                <p
                  data-testid="xo-score-p1"
                  className="text-3xl font-extrabold text-[#1B130E] mt-2 tabular-nums"
                >
                  {game.scores.P1}
                </p>
              </div>

              <div
                className={`rounded-xl p-5 border transition-colors ${
                  game.currentTurn === 'P2' && !game.winner
                    ? 'bg-[#E3C89C] border-[#B68E56]'
                    : 'bg-[#F7F3EA] border-[#D8CCB8]'
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-[#4B3629]">
                  <CupMarker player="P2" size={20} />
                  <span>PLAYER 2</span>
                </div>
                <p
                  data-testid="xo-score-p2"
                  className="text-3xl font-extrabold text-[#1B130E] mt-2 tabular-nums"
                >
                  {game.scores.P2}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 text-base font-bold text-[#1B130E]">
              <span>{statusText}</span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setGame((prev) => playAgainXO(prev))}
                className="px-6 py-2.5 rounded-full bg-[#3A2216] hover:bg-[#523222] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                Play Again
              </button>
              <button
                type="button"
                onClick={() => setGame(resetScoresXO())}
                className="px-6 py-2.5 rounded-full border border-[#5A4638] text-[#1B130E] hover:bg-[#E4DAC7] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                Reset Scores
              </button>
              <button
                type="button"
                onClick={onBackToSite}
                className="px-6 py-2.5 rounded-full border border-[#5A4638] text-[#1B130E] hover:bg-[#E4DAC7] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                Back to Nasken Coffee
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
