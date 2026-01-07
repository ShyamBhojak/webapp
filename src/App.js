import './App.css';
import Navbar from './components/Navbar';
import Home from './screens/Home';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Signup from './screens/Signup';
import Login from './screens/Login';
function App() {
  return (
    <Router>
      <Navbar />
      <div>
        <Routes>
          <Route exact path='/' element = {<Home />} />
          <Route exact path='/signup' element = {<Signup />} />
          <Route exact path='/login' element = {<Login />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
