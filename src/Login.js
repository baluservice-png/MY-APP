import React, { useState } from 'react';
import { useRef } from 'react';
import { Routes, Route, Link } from 'react-router-dom';

import First from './App';
import Second from './Myapp';

/*
function Login() 
{
    const [name, setName] = useState("");
    const labelRef = useRef(null);
  
  

    // Handler triggered by the submit button
     const handleSubmit = (event) => {
    // 1. Prevent the default browser page refresh behavior
    event.preventDefault(); 
    
    // 2. Process form data (e.g., call an API)
    console.log("Submitted Name:", name);
    if (name == "csc")
    {
        labelRef.current.innerText="Login Success";
        
            }
    else
        { 
        labelRef.current.innerText="Invalid Login";
                
        }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Enter your name:
        <input 
          type="text" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
        />
      </label>
    
      <button type="submit">Submit</button> <br></br>
        <label ref={labelRef}>display</label>
    </form>

    
  );
}
*/


function Login() {
  const [activeApp, setActiveApp] = useState('first');

  return (
    <div>
      <button onClick={() => setActiveApp('first')}>Load App 1</button>
      <button onClick={() => setActiveApp('second')}>Load App 2</button>

      <div className="app-container">
        {activeApp === 'first' ? <First /> : <Second />}
      </div>
    </div>
  );
}
export default Login;