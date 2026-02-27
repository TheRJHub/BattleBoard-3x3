import React, { createContext, useState, useEffect } from "react";
import { saveName, getName } from "../store/storage";

type StatsType = {
  wins: number;
  losses: number;
  draws: number;
};

type PlayerType = {
  name: string;
  stats: StatsType;
};

type ContextType = {
  player: PlayerType;
  setPlayerName: (name: string) => void;
  updateStats: (result: "win" | "loss" | "draw") => void;
  loading: boolean;
};

export const PlayerContext = createContext<ContextType>({
  player: { name: "", stats: { wins: 0, losses: 0, draws: 0 } },
  setPlayerName: () => {},
  updateStats: () => {},
  loading: true,
});

export const PlayerProvider = ({ children }: any) => {
  const [player, setPlayer] = useState<PlayerType>({
    name: "",
    stats: { wins: 0, losses: 0, draws: 0 },
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadName = async () => {
      const savedName = await getName();
      if (savedName) {
        setPlayer(prev => ({ ...prev, name: savedName }));
      }
      setLoading(false);
    };

    loadName();
  }, []);

  const setPlayerName = async (name: string) => {
    await saveName(name);
    setPlayer(prev => ({ ...prev, name }));
  };

  const updateStats = (result: "win" | "loss" | "draw") => {
    setPlayer(prev => ({
      ...prev,
      stats: {
        wins: result === "win" ? prev.stats.wins + 1 : prev.stats.wins,
        losses: result === "loss" ? prev.stats.losses + 1 : prev.stats.losses,
        draws: result === "draw" ? prev.stats.draws + 1 : prev.stats.draws,
      },
    }));
  };

  return (
    <PlayerContext.Provider
      value={{ player, setPlayerName, updateStats, loading }}
    >
      {children}
    </PlayerContext.Provider>
  );
};