import { useParams } from 'react-router-dom';

const ResultsPage = () => {
  const { gameId } = useParams();

  return (
    <div>
      <h1>Game Results</h1>
      <p>Game ID: {gameId}</p>
      <p>This is where the game results will be displayed.</p>
    </div>
  );
};

export default ResultsPage;
