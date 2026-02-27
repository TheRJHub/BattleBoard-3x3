import React, { useState, useContext, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Modal,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { checkWinner } from "../utils/gameLogic";
import { botMove } from "../utils/bot";
import { PlayerContext } from "../context/PlayerContext";

const { width } = Dimensions.get("window");
const CELL_SIZE = width / 3 - 20;

export default function Game() {
  const { mode, difficulty } = useLocalSearchParams();
  const router = useRouter();
  const { player: playerData, updateStats } = useContext(PlayerContext);

  const [board, setBoard] = useState<(string | null)[]>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState("X");
  const [winner, setWinner] = useState<string | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [isBotThinking, setIsBotThinking] = useState(false);

  // BOT MOVE
  useEffect(() => {
    if (mode === "bot" && currentPlayer === "O" && !winner) {
      setIsBotThinking(true);

      const timer = setTimeout(() => {
        const move = botMove(
          board,
          (difficulty as "easy" | "medium" | "hard") || "medium"
        );

        if (move !== null && move !== undefined) {
          makeMove(move);
        }

        setIsBotThinking(false);
      }, 600);

      return () => clearTimeout(timer);
    }
  }, [currentPlayer]);

  const makeMove = (index: number) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    const result = checkWinner(newBoard);

    if (result) {
      setWinner(result);
      setModalVisible(true);

      if (result === "draw") {
        updateStats("draw");
      } else if (mode === "bot") {
        updateStats(result === "X" ? "win" : "loss");
      } else {
        updateStats("win");
      }
    } else {
      setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
    }
  };

  const handleMove = (index: number) => {
    if (winner) return;

    // Prevent double tap in bot mode
    if (mode === "bot") {
      if (currentPlayer !== "X") return;
      if (isBotThinking) return;
    }

    makeMove(index);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer("X");
    setWinner(null);
    setModalVisible(false);
  };

  const getWinnerMessage = () => {
    if (winner === "draw") return "It's a Draw!";

    if (mode === "manual") {
      return winner === "X"
        ? `${playerData.name} wins!`
        : "Player 2 wins!";
    }

    return winner === "X"
      ? `${playerData.name} wins!`
      : "RJ wins!";
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {mode === "bot"
          ? `Bot Mode (${difficulty})`
          : "2 Player Mode"}
      </Text>

      {/* BOARD */}
      <View style={styles.board}>
        {board.map((cell, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.cell,
              isBotThinking && { opacity: 0.6 },
            ]}
            onPress={() => handleMove(index)}
            disabled={
              !!winner ||
              (mode === "bot" && currentPlayer !== "X") ||
              isBotThinking
            }
          >
            <Text style={styles.cellText}>{cell}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* RESULT MODAL */}
      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={styles.modalContainer}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>
              {getWinnerMessage()}
            </Text>

            <TouchableOpacity
              style={styles.modalButton}
              onPress={resetGame}
            >
              <Text style={styles.modalButtonText}>Play Again</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.modalButton, { backgroundColor: "#444" }]}
              onPress={() => {
                setModalVisible(false);
                router.replace("/home");
              }}
            >
              <Text style={styles.modalButtonText}>Back</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 20,
    color: "#38bdf8",
    marginBottom: 20,
    fontWeight: "600",
  },
  board: {
    width: width - 20,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  cell: {
    width: CELL_SIZE,
    height: CELL_SIZE,
    margin: 5,
    backgroundColor: "#1e293b",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 12,
  },
  cellText: {
    fontSize: 40,
    color: "white",
    fontWeight: "bold",
  },

  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.8)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    backgroundColor: "#1e293b",
    padding: 30,
    borderRadius: 15,
    width: "80%",
    alignItems: "center",
  },
  modalTitle: {
    fontSize: 22,
    color: "#22c55e",
    marginBottom: 20,
    fontWeight: "bold",
  },
  modalButton: {
    padding: 12,
    backgroundColor: "#38bdf8",
    borderRadius: 10,
    width: "80%",
    alignItems: "center",
    marginBottom: 10,
  },
  modalButtonText: {
    color: "#0f172a",
    fontWeight: "bold",
  },
});