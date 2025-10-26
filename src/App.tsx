import { Outlet } from 'react-router-dom';
import { useTastingTour } from './hooks/useTastingTour';
import './App.css';

function App() {
  const { currentTheme, cycleTheme } = useTastingTour();

  const appStyle = {
    backgroundColor: currentTheme.backgroundColor,
    color: currentTheme.textColor,
    fontFamily: currentTheme.fontFamily,
    minHeight: '100vh',
    padding: '2rem',
    transition: 'background-color 0.5s ease, color 0.5s ease',
  };

  const buttonStyle = {
    backgroundColor: currentTheme.primaryColor,
    color: 'white',
    borderColor: currentTheme.secondaryColor,
  };

  return (
    <div style={appStyle} className="container-fluid">
      <header className="text-center">
        <h1>Welcome to the Tasty Tour!</h1>
        <p>Current Theme: <strong>{currentTheme.name}</strong></p>
        <button className="btn btn-sm" style={buttonStyle} onClick={cycleTheme}>
          Cycle Theme
        </button>
        <hr style={{ borderColor: currentTheme.primaryColor }} />
      </header>
      
      <main className="mt-5">
        <Outlet />
      </main>
    </div>
  );
}

export default App;