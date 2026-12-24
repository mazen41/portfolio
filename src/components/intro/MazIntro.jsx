// Intro gate removed in phase 2. Provider kept as a passthrough so existing
// imports keep working; the hero is visible immediately, no tap required.
import { createContext, useContext } from 'react';

const MazIntroContext = createContext({
  heroRobotActive: false,
  muted: true,
  speaking: false,
  toggleMute: () => {},
  speakText: () => {},
});

export function MazIntroProvider({ children }) {
  return (
    <MazIntroContext.Provider
      value={{ heroRobotActive: false, muted: true, speaking: false, toggleMute: () => {}, speakText: () => {} }}
    >
      {children}
    </MazIntroContext.Provider>
  );
}

export function useMazIntro() {
  return useContext(MazIntroContext);
}
