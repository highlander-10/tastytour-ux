import { useParams } from 'react-router-dom';

const PlayerGamePage = () => {
  const { gameId, playerId } = useParams();

  return (
    <div>
      <h1>Player Game View</h1>
      <p>Game ID: {gameId}</p>
      <p>Player ID: {playerId}</p>
      <p>This is where the player will see the questions and submit their answers.</p>
    </div>
  );
};

export default PlayerGamePage;
