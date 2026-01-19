// Frontend Entry Point
// This is the first JavaScript file that runs in the React app

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Get the root element from HTML
const root = ReactDOM.createRoot(document.getElementById('root'));

// Render the App component
// React.StrictMode helps identify potential problems in the app
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Note: In React 18+, we use createRoot instead of render
