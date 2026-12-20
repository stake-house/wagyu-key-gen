import { createRoot } from "react-dom/client";
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

import App from "./App";
import './index.css';

// We find our app DOM element as before
const app = document.getElementById("app");

// Finally, we render our top-level component to the actual DOM.
createRoot(app!).render(<App />);
