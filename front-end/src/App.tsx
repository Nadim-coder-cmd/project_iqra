import {Home} from "./pages/home";
import {Registration} from "./pages/registration";
import {Courses} from "./pages/home";
import {Maktab} from './pages/home';
import {Arabic} from './pages/home';
import {Fiqh} from './pages/home';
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
        <Route path="/maktab" element={<Maktab/>} />
        <Route path="/arabic" element={<Arabic/>} />
        <Route path="/fiqh" element={<Fiqh/>} />
        <Route path="/registration" element={<Registration/>} />
        <Route path="/sign-in" element={<SignIn/>} />
        
      </Routes>
    </Router>
);

}

export default App;


