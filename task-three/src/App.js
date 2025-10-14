
import React, { useState } from 'react';
import './App.css';

const TaskButton = () => {
  const [isCompleted, setIsCompleted] = useState(false);

  const handleClick = () => {
    setIsCompleted(true);
    alert("Task completed successfully!");
  }

  return (
    <button style={{backgroundColor: isCompleted ? "red" : "green"}} onClick={handleClick}>
      {isCompleted ? "Task Completed" : "Complete Task"}
    </button>
  );
};
function Container () {
  return (
    <div className='card'>
      <img src="https://picsum.photos/200" alt=""/>
      <div className="container">
      <h2><b>Task three</b></h2> 
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic
        saepe eum autem ex labore numquam cum nulla maiores sint quam animi voluptatibu
        architecto nesciunt corrupti quidem, in, accusamus, nemo cupiditate.
      </p>
      <TaskButton />
    </div>
    </div>
    
  );
}
function App() {
  return (
    <div className="App">
      <div className='flex'>
      <Container />
      <Container />
      <Container />
      
    </div>
    </div>
  );
}


export default App;
