import { useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import TaskCard from './TaskCard';
import TaskForm from './TaskForm';
import About from './About'; 

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const [tasks, setTasks] = useState([
    { title: "Complete Internship Project", status: "In Progress" },
    { title: "Prepare for Meeting", status: "Pending" }
  ]);

  const addTask = (title) => {
    setTasks([...tasks, { title, status: "Pending" }]);
  };

  const deleteTask = (indexToDelete) => {
    setTasks(tasks.filter((_, index) => index !== indexToDelete));
  };

  const clearAll = () => {
    if(confirm("Are you sure you want to delete all?")) {
      setTasks([]);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      <Header changePage={setCurrentPage} />

      {/* --- CONTENT AREA --- */}
      <div style={{ flex: 1 }}>
        
        {/* 1. PROFESSIONAL HOME PAGE (Hero Section) */}
        {currentPage === 'home' && (
          <div style={{ 
            textAlign: 'center', 
            padding: '100px 20px', 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', // Blue-Purple Gradient
            color: 'white',
            minHeight: '60vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            <h1 style={{ fontSize: '3.5rem', marginBottom: '20px', fontWeight: 'bold' }}>
              Manage Your Work efficiently.
            </h1>
            <p style={{ fontSize: '1.5rem', maxWidth: '700px', marginBottom: '40px', opacity: '0.9' }}>
              Plan, track, and deliver your team's best work with TaskMaster. 
              Simple, flexible, and powerful.
            </p>
            <button 
              onClick={() => setCurrentPage('tasks')}
              style={{ 
                padding: '15px 40px', 
                fontSize: '18px', 
                backgroundColor: 'white', 
                color: '#764ba2', 
                border: 'none', 
                borderRadius: '50px', 
                fontWeight: 'bold',
                cursor: 'pointer',
                boxShadow: '0 5px 15px rgba(0,0,0,0.2)'
              }}
            >
              Get Started for Free 🚀
            </button>
          </div>
        )}

        {/* 2. ABOUT PAGE */}
        {currentPage === 'about' && (
          <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
            <About />
          </div>
        )}

        {/* 3. TASK MANAGER PAGE */}
        {currentPage === 'tasks' && (
          <div style={{ maxWidth: '1000px', margin: '40px auto', padding: '0 20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '28px', color: '#333' }}>My Dashboard 📊</h2>
              {tasks.length > 0 && (
                <button onClick={clearAll} style={{ background: '#ff4d4d', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>
                  Clear All
                </button>
              )}
            </div>
            
            {/* Form Component */}
            <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '15px', boxShadow: '0 5px 15px rgba(0,0,0,0.05)', marginBottom: '30px' }}>
              <TaskForm addTask={addTask} />
            </div>

            {/* Grid Layout for Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
              {tasks.length === 0 ? (
                <p style={{ textAlign: 'center', width: '100%', color: 'gray', fontSize: '18px' }}>🚀 No tasks pending! Great job.</p>
              ) : null}
              
              {tasks.map((task, index) => (
                <TaskCard 
                  key={index} 
                  id={index}
                  title={task.title} 
                  status={task.status} 
                  onDelete={deleteTask} 
                />
              ))}
            </div>
          </div>
        )}

      </div>

      <Footer />
    </div>
  );
}

export default App;