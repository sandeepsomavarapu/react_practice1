
import { useState } from 'react';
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
import LifeCycleDemo from './Day4Examples/LifeCycleDemo';
import ListProducts from './Day4Examples/ListProducts';
import ListUsers from './Day4Examples/ListUsers';
import FunctionalComponentDemo from './FunctionalComponentDemo';
import Welcome from './Welcome';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Routes, Route, Link } from "react-router";
import { CartContext } from './Day4Examples/CartContext';
import Child from './Child';
import Counter from "./features/counter/Counter"

function App() {
  const [cartCount,setCartCount]=useState(0);

  const addToCart=()=>{
    setCartCount(prev=>prev+1)
  }

  return (
    <Counter/>
    // <CartContext.Provider value={{cartCount,addToCart}}>

    // <Child/>
    // <FunctionalComponentDemo/>

    // </CartContext.Provider>




    // <div>

    //   <nav className="navbar navbar-expand-sm bg-dark navbar-dark">
    //     <div className="container-fluid">
    //       <ul className="navbar-nav">
    //         <li className="nav-item">
    //           <Link className="nav-link active" to="page1">Page</Link>
    //         </li>
    //         <li className="nav-item">
    //           <Link className="nav-link active" to="page2">Page2</Link>
    //         </li>
    //         <li className="nav-item">
    //           <Link className="nav-link active" to="page3">Page3</Link>
    //         </li>
    //         <li className="nav-item">
    //           <Link className="nav-link active" to="listemps">Employees</Link>
    //         </li>
    //         <li className="nav-item">
    //           <Link className="nav-link active" to="methods">LifeCycle</Link>
    //         </li>
    //         <li className="nav-item">
    //           <Link className="nav-link active" to="users">Users</Link>
    //         </li>
    //           <li className="nav-item">
    //           <Link className="nav-link active" to="products">Products</Link>
    //         </li>
    //       </ul>
    //     </div>
    //   </nav>

    //   <Routes>
    //     <Route path="/" Component={Page1}></Route>
    //     <Route path='page1' Component={Page1}></Route>
    //     <Route path='page2' Component={Page2}></Route>
    //     <Route path='page3' Component={Page3}></Route>
    //     <Route path='users' Component={ListUsers}></Route>
    //     <Route path='methods' Component={LifeCycleDemo}></Route>
    //     <Route path='listemps' Component={ListEmployees}></Route>
    //     <Route path='products' Component={ListProducts}></Route>
    //   </Routes>
   // </div>
  );
}

export default App;
