import { useForm } from "react-hook-form";
import { useSessions } from "../context/SessionContext";

const defaultValues = {
  topic: "",
  subject: "DSA",
  duration: 10,
  priority: "Medium",
  date: ""
};

function SessionForm() {
  const { addSession } = useSessions();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({ defaultValues });

  const onSubmit = (data) => {
    addSession({
      ...data,
      duration: Number(data.duration)
    });
    reset(defaultValues);
  };

  return (
    <section className="panel">
      <h2>Add</h2>

      <form className="session-form" onSubmit={handleSubmit(onSubmit)}>
        <label className="field">
          <span>Topic</span>
          <input
            type="text"
            placeholder="Arrays revision"
            {...register("topic", {
              required: "Topic name is required"
            })}
          />
          {errors.topic ? (
            <small className="error-text">{errors.topic.message}</small>
          ) : null}
        </label>

        <label className="field">
          <span>Subject</span>
          <select {...register("subject")}>
            <option value="DSA">DSA</option>
            <option value="Web Dev">Web Dev</option>
            <option value="DBMS">DBMS</option>
            <option value="OS">OS</option>
            <option value="Other">Other</option>
          </select>
        </label>

        <label className="field">
          <span>Duration</span>
          <input
            type="number"
            min="10"
            {...register("duration", {
              required: "Duration is required",
              valueAsNumber: true,
              min: {
                value: 10,
                message: "Duration must be at least 10 minutes"
              }
            })}
          />
          {errors.duration ? (
            <small className="error-text">{errors.duration.message}</small>
          ) : null}
        </label>

        <label className="field">
          <span>Priority</span>
          <select {...register("priority")}>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </label>

        <label className="field">
          <span>Date</span>
          <input
            type="date"
            {...register("date", {
              required: "Date is required"
            })}
          />
          {errors.date ? (
            <small className="error-text">{errors.date.message}</small>
          ) : null}
        </label>

        <button className="primary-button" type="submit">
          Add
        </button>
      </form>
    </section>
  );
}

export default SessionForm;
