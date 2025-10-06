import { useDispatch, useSelector } from "react-redux";
import GameLayout from "./GameLayout";

const Game = () => {
  const state = useSelector((state) => state);
  const dispatch = useDispatch();

  const handleCellClick = (index) => {
    dispatch({ type: "MOVE", payload: { index } });
  };

  const handleReset = () => {
    dispatch({ type: "RESET" });
  };

  return (
    <GameLayout
      field={state.field}
      onCellClick={handleCellClick}
      currentPlayer={state.currentPlayer}
      isGameEnded={state.isGameEnded}
      isDraw={state.isDraw}
      onReset={handleReset}
    />
  );
};

export default Game;
