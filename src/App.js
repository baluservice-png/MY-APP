import logo from './logo.svg';
import './App.css';
import Myapp from './Myapp';



function kwtohp(kw) {
  return kw * 1.36;
}
  const myfunc = () => {
    alert('Hello World');
  };


  function App() {
   const hp = 400 * 1.36;

   const myobj = {
    name: "Fiat",
    model: "500",
    color: "white"
  };
   const mystyles = {
    color: "red",
    fontSize: "20px",
    backgroundColor: "lightyellow",
  };

  
   return (
    <div>
      
    Login:<input type="text" size="20" /> <br/>
    Password:<input type="password" size="20" /><hr />  
   
    
    <p>It has {218 * 1.36} horsepower</p>
    <p>It has {hp} horsepower</p>
     <p>It has {kwtohp(218)} horsepower</p>
     <h1>My car is a {myobj.color} {myobj.name} {myobj.model}</h1>
    <button onClick={myfunc}>Click me</button><br/>
    <button onClick={myfunc} disabled>Click me</button> 
    <button onClick={myfunc} disabled={false}>Click me</button>
         <h1 style={mystyles}>My car</h1>
         <Myapp show={myfunc} />  
    </div>
    
    
  );
 
}

export default App;
