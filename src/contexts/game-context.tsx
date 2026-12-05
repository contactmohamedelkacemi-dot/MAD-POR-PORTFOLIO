"use client";

import dynamic from "next/dynamic";
import { createContext, useCallback, useMemo, useState, type ReactNode } from "react";
import type { Socket } from "socket.io-client";
import { LocalGameSocket } from "@/components/game/engine/local-game-server";

// three.js stays out of the main bundle until the game opens
const GameOverlay = dynamic(() => import("@/components/game/game-overlay"), { ssr: false });

type GameContextType = {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  playing: number; // players in game across all rooms (solo mode: always 0)
};

export const GameContext = createContext<GameContextType>({
  isOpen: false,
  open: () => {},
  close: () => {},
  playing: 0,
});

export const GameContextProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  // Solo mode: the "socket" is a local simulation, created lazily on first open.
  const [socket, setSocket] = useState<LocalGameSocket | null>(null);

  const open = useCallback(() => {
    setSocket((current) => current ?? new LocalGameSocket());
    setIsOpen(true);
  }, []);
  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo(() => ({ isOpen, open, close, playing: 0 }), [isOpen, open, close]);

  return (
    <GameContext.Provider value={value}>
      {children}
      {isOpen && socket && (
        <GameOverlay socket={socket as unknown as Socket} onClose={close} />
      )}
    </GameContext.Provider>
  );
};
