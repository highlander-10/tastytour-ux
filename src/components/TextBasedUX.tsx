import { useTastingTour } from '../hooks/useTastingTour';

const TextBasedUX = () => {
  const { currentTheme, filteredTastings } = useTastingTour();

  return (
    <div style={{ border: '1px solid #ccc', padding: '1rem', marginTop: '2rem' }}>
      <h3>Text-Based UX (for testing)</h3>
      <pre>
        {JSON.stringify(
          {
            currentTheme: currentTheme.name,
            filteredTastings: filteredTastings.map(t => t.name),
          },
          null,
          2
        )}
      </pre>
    </div>
  );
};

export default TextBasedUX;
