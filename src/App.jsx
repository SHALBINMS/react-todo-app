import { useState } from "react";
import "./App.css";

function App(){
  const [tasks,setTasks] = useState([]);
  const [input,setInput] = useState("");

  const addTask = () => {
    if (input === "") return ;
    setTasks([...tasks, { text: input, completed: false }]);
    setInput("");
  }

  const deleteTask = (deleteIndex) => {
    setTasks(tasks.filter((_,index) => index !== deleteIndex))
  };
const toggleTask = (indexToToggle) => {
  setTasks(
    tasks.map((task, index) =>
      index === indexToToggle
        ? { ...task, completed: !task.completed }
        : task
    )
  );
};
  return(
    <div className="app">
      <div className="todo-container">
        <h1>Todo App</h1>

        <div className="input-section">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if(e.key === "Enter")
              {
                 addTask();
              }
            }}  
            placeholder="Enter the task"
          />
          <button onClick={addTask}>Add</button>
        </div>

        <ul className="task-list">
          {tasks.map((task,index) => (
            <li
              key={index}
              className="task"
              onClick={() => toggleTask(index)}
            >
              <span className={task.completed ? "completed" : ""}>⚽ {task.text}</span>
              <button
                onClick={(e) => {
                    e.stopPropagation();
                    deleteTask(index);
                  }}
              >
              Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;