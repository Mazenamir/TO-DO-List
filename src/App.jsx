import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import TodoList from "./pages/TodoList";
import AddTodo from "./pages/AddTodo";
import { useState } from "react";
function App() {
  const [myTasks, setMyTasks] = useState([
    { id: 1, text: "Task 1", status: "Pending" },
  { id: 2, text: "Task 2", status: "Done" }
  ]);


  
  

 const handleDelete = (id) => {
  const updatedTasks = myTasks.filter((t) => t.id !== id);
  setMyTasks(updatedTasks);
};
  return (
    

    <div className="d-flex min-vh-100">
      <Sidebar />
      <main className="flex-grow-1 p-4 bg-light">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/todos" element={<TodoList myTasks={myTasks} handleDelete={handleDelete} />}/>            
            <Route path="add" element={<AddTodo />} />        
          </Routes>
      </main>
    </div>

    
  );
}
export default App;
