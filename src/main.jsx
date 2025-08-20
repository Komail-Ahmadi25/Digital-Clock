import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import WallClock from './camponents/WallClock';
createRoot(document.getElementById('root')).render(
  <StrictMode>
    < WallClock/>
  </StrictMode>
);
