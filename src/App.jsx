import SessionForm from "./components/SessionForm";
import SessionList from "./components/SessionList";

function App() {
  return (
    <main className="page">
      <h1 className="page-title">Study Sessions</h1>
      <section className="dashboard">
        <SessionForm />
        <SessionList />
      </section>
    </main>
  );
}

export default App;
