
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
import Page1 from './Day3Examples/Page1';
import Page2 from './Day3Examples/Page2';
import Page3 from './Day3Examples/Page3';
import ProductsList from './Day3Examples/ProductsList';
import FunctionalComponentDemo from './FunctionalComponentDemo';
import Welcome from './Welcome';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Routes, Route, Link } from "react-router";


function App() {
  return (
    <div>

      <nav class="navbar navbar-expand-sm bg-dark navbar-dark">
        <div class="container-fluid">
          <ul class="navbar-nav">
            <li class="nav-item">
              <Link class="nav-link active" to="page1">Page</Link>
            </li>
            <li class="nav-item">
              <Link class="nav-link active" to="page2">Page2</Link>
            </li>
            <li class="nav-item">
              <Link class="nav-link active" to="page3">Page3</Link>
            </li>
            <li class="nav-item">
              <Link class="nav-link active" to="listemps">Employees</Link>
            </li>

          </ul>
        </div>
      </nav>

      <Routes>
        <Route path="/" Component={Page1}></Route>
        <Route path='page1' Component={Page1}></Route>
        <Route path='page2' Component={Page2}></Route>
        <Route path='page3' Component={Page3}></Route>
        <Route path='listemps' Component={ListEmployees}></Route>
      </Routes>
    </div>
  );
}

export default App;
