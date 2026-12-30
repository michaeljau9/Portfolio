import React, { useState, useCallback } from "react";
import { createRoot } from "react-dom/client";
import "page-flip/src/Style/stPageFlip.css";
import App from "./App.jsx";
import LetterIntro, { shouldSkipLetterIntro } from "./components/LetterIntro.jsx";

function Root() {
  const [introDone, setIntroDone] = useState(() => shouldSkipLetterIntro());
  const onIntroComplete = useCallback(() => setIntroDone(true), []);

  if (introDone) {
    return <App />;
  }

  return <LetterIntro onComplete={onIntroComplete} />;
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>,
);