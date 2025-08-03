import React from "react";
import AddTask from "./components/AddTask";
import Todos from "./components/Todos";
function App() {
  return (
    <div className="container mx-auto p-4 ">
      <AddTask />
      <Todos />
    </div>
  );
}

export default App;
