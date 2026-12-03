import { useEffect, useState } from "react";
import "./App.css";
import tasks from "../../data/tasks.json";
import Header from "./components/Header";
import TaskList from "./components/TaskList";
import StorageStatus from "./components/StorageStatus";
import { ensureTasksFile } from "./storage/ensureTasksFile";

function App() {
  const [storage, setStorage] = useState(null);
  const [storageError, setStorageError] = useState("");

  useEffect(() => {
    async function init() {
      try {
        setStorage(await ensureTasksFile());
      } catch (err) {
        setStorageError(err.message);
      }
    }
    init();
  }, []);

  return (
    <div className="app-container">
      <Header taskCount={tasks.length} />
      <StorageStatus info={storage} error={storageError} />
      <TaskList tasks={tasks} />
    </div>
  );
}

export default App;