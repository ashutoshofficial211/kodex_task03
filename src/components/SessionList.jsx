import { useSessions } from "../context/SessionContext";
import SessionCard from "./SessionCard";

function SessionList() {
  const { sessions, totalDuration } = useSessions();

  return (
    <section className="panel">
      <h2>Sessions</h2>

      <div className="stats-row">
        <div className="stat-card">
          <span>Count</span>
          <strong>{sessions.length}</strong>
        </div>
        <div className="stat-card">
          <span>Minutes</span>
          <strong>{totalDuration} mins</strong>
        </div>
      </div>

      {sessions.length === 0 ? (
        <div className="empty-state">
          <h3>No sessions added yet.</h3>
          <p>Add one from the form to see it here.</p>
        </div>
      ) : (
        <div className="session-grid">
          {sessions.map((session) => (
            <SessionCard key={session.id} session={session} />
          ))}
        </div>
      )}
    </section>
  );
}

export default SessionList;
