import { useState } from "react";
import CreateUser from "./components/CreateUser";
import UserDetails from "./components/UserDetails";
import "./App.css";

function App() {
  // Bumped after a user is created so UserDetails refetches the list
  const [refresh, setRefresh] = useState(0);

  return (
    <div className="app">
      {/* Page header */}
      <header className="app-header">
        <h1 className="app-title">
          VitalBliss <span>User Management</span>
        </h1>
        <p className="app-subtitle">Create, view, edit and remove users.</p>
      </header>

      {/* Form on the left (top on mobile), table on the right (below on mobile) */}
      <main className="app-main">
        <aside className="app-sidebar">
          <CreateUser onUserCreated={() => setRefresh(refresh + 1)} />
        </aside>
        <section className="app-content">
          <UserDetails refresh={refresh} />
        </section>
      </main>

      <footer className="app-footer">
        &copy; {new Date().getFullYear()} VitalBliss
      </footer>
    </div>
  );
}

export default App;