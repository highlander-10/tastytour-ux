import { useSearchParams } from 'react-router-dom';

const JoinPage = () => {
  const [searchParams] = useSearchParams();
  const gameId = searchParams.get('gameId');
  const playerId = searchParams.get('playerId');

  // Here you would typically have logic to automatically log the player in
  // and redirect them to the game page.

  return (
    <div>
      <h1>Joining Game...</h1>
      <p>Game ID: {gameId}</p>
      <p>Player ID: {playerId}</p>
    </div>
  );
};

export default JoinPage;
