import React from 'react';
import Lobby from './pages/Lobby';
import { CarritoProvider } from './Context/CarritoContext';

function App() {
  return (
    <CarritoProvider>
      <Lobby />
    </CarritoProvider>
  );
}

export default App;