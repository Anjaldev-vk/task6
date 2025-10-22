import { useState } from "react";
import "./App.css";
import { addtodo, editTodo, deleteTodo } from "./Slice";
import { useDispatch, useSelector } from "react-redux";
import { length } from "./createselector";

function App() {
  const [task, setTask] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  const dispatch = useDispatch();
  const list = useSelector((state) => state.todo.list);
  const count = useSelector(length);

  const handleAddTask = () => {
    if (task.trim()) {
      dispatch(addtodo(task));
      setTask("");
    }
  };

  const handleSaveTask = () => {
    dispatch(editTodo({ id: editId, text: task }));
    setTask("");
    setIsEditing(false);
    setEditId(null);
  };

  const handleEditClick = (todo) => {
    setTask(todo.text);
    setIsEditing(true);
    setEditId(todo.id);
  };

  return (
    <>
      <div className="todo-app">
        <header className="app-header">
          <h1>Todo List</h1>
          <p>You have {count} tasks.</p>
        </header>

        <div className="task-input-container">
          <input
            type="text"
            value={task}
            placeholder="Enter Your Task"
            onChange={(e) => setTask(e.target.value)}
            className="task-input"
          />
          {isEditing ? (
            <button onClick={handleSaveTask} className="btn save-btn">
              Save Changes
            </button>
          ) : (
            <button onClick={handleAddTask} className="btn add-btn">
              Add New Task
            </button>
          )}
        </div>

        <div className="task-list">
          {list.map((todo) => {
            return (
              <div key={todo.id} className="task-item">
                <span className="task-text">{todo.text}</span>
                <div className="task-actions">
                  <button
                    onClick={() => handleEditClick(todo)}
                    className="btn edit-btn"
                  >
                    Edit
                  </button>
                  <button onClick={() => dispatch(deleteTodo(todo.id))} className="btn delete-btn">
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default App;
