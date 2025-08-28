import {Home} from "./pages/home";
import {Registration} from "./pages/registration";
import {Courses} from "./pages/home";
import {Beginners} from './pages/home';
import {Intermediate} from './pages/home';
import {Advanced} from './pages/home';
import {About} from './pages/home'
import SignIn from "./pages/signin";


import { BrowserRouter as Router, Routes, Route } from "react-router-dom";


export function App() {
  return(
  <Router>
      <Routes>
        <Route path="/" element={<Home/>} />
         <Route path="/about" element={<About/>} />
         <Route path="/courses" element={<Courses/>} />
        <Route path="/beginners" element={<Beginners/>} />
        <Route path="/intermediate" element={<Intermediate/>} />
        <Route path="/advanced" element={<Advanced/>} />
        <Route path="/registration" element={<Registration/>} />
        <Route path="/sign-in" element={<SignIn/>} />
        
      </Routes>
    </Router>
);

}

export default App;


