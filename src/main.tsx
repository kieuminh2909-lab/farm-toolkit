import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import FarmToolkit from './FarmToolkit';

// Optional: URL of your photo-diagnosis backend for Plant Doctor.
// Leave undefined to keep the photo tool in "needs a backend" mode.
const DIAGNOSE_URL: string | undefined = undefined;

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <FarmToolkit diagnoseUrl={DIAGNOSE_URL} />
  </React.StrictMode>
);
