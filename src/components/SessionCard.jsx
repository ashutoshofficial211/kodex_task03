import { useSessions } from "../context/SessionContext";

const priorityClasses = {
  High: "priority-high",
  Medium: "priority-medium",
  Low: "priority-low"
};

function SessionCard({ session }) {
  const { deleteSession } = useSessions();

  return (
    <article className="session-card">
      <div className="card-header">
        <span className={`priority-pill ${priorityClasses[session.priority]}`}>
          {session.priority}
        </span>
        <span className="session-date">{session.date}</span>
      </div>

      <h3>{session.topic}</h3>

      <div className="session-meta">
        <p>
          <span>Subject</span>
          <strong>{session.subject}</strong>
        </p>
        <p>
          <span>Duration</span>
          <strong>{session.duration} mins</strong>
        </p>
      </div>

      <button
        className="delete-button"
        type="button"
        onClick={() => deleteSession(session.id)}
      >
        Delete
      </button>
    </article>
  );
}

export default SessionCard;
