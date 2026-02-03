import { useState } from "react";
import AddTodo from "./components/AddTodo";
import Todos from "./components/Todos";
import UpdateTodo from "./components/UpdateTodo";

function App() {
  const [updateStatus, setUpdateStatus] = useState(false);
  const [selectedTodo, setSelectedTodo] = useState({});
  return (
    <>
      {updateStatus ? <UpdateTodo selectedTodo={selectedTodo} /> : <AddTodo />}

      <Todos
        setUpdateStatus={setUpdateStatus}
        setSelectedTodo={setSelectedTodo}
      />
    </>
  );
}

export default App;
