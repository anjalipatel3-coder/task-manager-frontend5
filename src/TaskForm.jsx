import { useState } from 'react';

function TaskForm({ addTask }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text) return;
    addTask(text);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ margin: '20px' }}>
      <input 
        type="text" 
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        placeholder="Add new task..." 
        style={{ padding: '8px' }}
      />
      <button type="submit" style={{ padding: '8px', marginLeft: '5px', backgroundColor: 'blue', color: 'white' }}>
        Add Task
      </button>
    </form>
  );
}

export default TaskForm;