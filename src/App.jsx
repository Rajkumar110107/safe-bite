import { BrowserRouter } from 'react-router-dom';
import Home from './pages/Home';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Home />
      </div>
    </BrowserRouter>
  );
}

export default App;
