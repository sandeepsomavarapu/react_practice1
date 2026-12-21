
import './App.css';
import Sandeep, { Child1, Greet } from './Child';
import ClassComponent from './ClassComponent';
import ClassComponentDemo from './ClassComponentDemo';
import ClassDemo from './Day2Examples/ClassDemo';
import EmployeeInfo from './Day2Examples/EmployeeInfo';
import FunctionalDemo from './Day2Examples/FunctionalDemo';
// import ListEmployees from './Day2Examples/ListEmployees';
import PropsDemo from './Day2Examples/PropsDemo';
import ListEmployees from './Day3Examples/ListEmployees';
import ProductsList from './Day3Examples/ProductsList';
import FunctionalComponentDemo from './FunctionalComponentDemo';
import Welcome from './Welcome';
import 'bootstrap/dist/css/bootstrap.min.css';


function App() {
  return (
    <div>
      <ProductsList msg="it from parent" name="suresh" age="22"></ProductsList>
      {/* <PropsDemo  name="NTT"></PropsDemo> */}
      {/* <h2>App Component</h2> */}
      {/* <EmployeeInfo></EmployeeInfo> */}
      {/* <ListEmployees></ListEmployees> */}
      {/* <ListEmployees></ListEmployees> */}
      {/* <FunctionalDemo></FunctionalDemo> */}
      {/* <ClassDemo></ClassDemo> */}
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
