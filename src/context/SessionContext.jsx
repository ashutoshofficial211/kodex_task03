import { createContext, useContext, useEffect, useState } from "react";

const SessionContext = createContext(null);
const STORAGE_KEY = "study-session-planner:sessions";

function createSessionId() {
  return `session-${Date.now()}-${Math.floor(Math.random() * 100000)}`;
}

function getStoredSessions() {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const storedSessions = window.localStorage.getItem(STORAGE_KEY);

    if (!storedSessions) {
      return [];
    }

    const parsedSessions = JSON.parse(storedSessions);
    return Array.isArray(parsedSessions) ? parsedSessions : [];
  } catch {
    return [];
  }
}

export function SessionProvider({ children }) {
  const [sessions, setSessions] = useState(getStoredSessions);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
  }, [sessions]);

  const addSession = (session) => {
    setSessions((currentSessions) => [
      {
        ...session,
        id: createSessionId()
      },
      ...currentSessions
    ]);
  };

  const deleteSession = (sessionId) => {
    setSessions((currentSessions) =>
      currentSessions.filter((session) => session.id !== sessionId)
    );
  };

  const totalDuration = sessions.reduce(
    (total, session) => total + Number(session.duration),
    0
  );

  return (
    <SessionContext.Provider
      value={{ sessions, addSession, deleteSession, totalDuration }}
    >
      {children}
    </SessionContext.Provider>
  );
}

export function useSessions() {
  const context = useContext(SessionContext);

  if (!context) {
    throw new Error("useSessions must be used inside SessionProvider");
  }

  return context;
}
