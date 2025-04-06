
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'

// Add a console log for debugging
console.log("Initializing application");

// Find the root element
const rootElement = document.getElementById("root");

if (!rootElement) {
  console.error("Root element not found!");
} else {
  // Create the root and render the app
  const root = createRoot(rootElement);
  root.render(<App />);
  console.log("App rendered successfully");
}
