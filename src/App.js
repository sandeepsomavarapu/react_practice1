
import './App.css';
import Sandeep, { Child1, Greet } from './Child';
import ClassComponent from './ClassComponent';
import ClassComponentDemo from './ClassComponentDemo';
import ClassDemo from './Day2Examples/ClassDemo';
import FunctionalDemo from './Day2Examples/FunctionalDemo';
import FunctionalComponentDemo from './FunctionalComponentDemo';
import Welcome from './Welcome';


function App() {
  return (
    <div>

      <p>welcome to REACT</p>
      
      {/* <FunctionalDemo></FunctionalDemo> */}
      <ClassDemo></ClassDemo>

      
      {/* <Sandeep></Sandeep>
      <Child1></Child1>
      <Welcome></Welcome>
      <Greet></Greet>
      <ClassComponent/>
      <ClassComponentDemo></ClassComponentDemo>
      <FunctionalComponentDemo></FunctionalComponentDemo> */}
    </div>
  );
}

export default App;
