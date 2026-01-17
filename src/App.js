import './App.css';
import Navbar from './components/Navbar';
import Home from './screens/Home';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Signup from './screens/Signup';
import Login from './screens/Login';
import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import '../node_modules/bootstrap-dark-5/dist/css/bootstrap-dark.min.css';
import '../node_modules/bootstrap/dist/js/bootstrap.bundle';
import '../node_modules/bootstrap/dist/js/bootstrap.bundle.min.js';
function App() {
  return (
    <Router>
      <Navbar />
      <div>
        <Routes>
          <Route exact path='/' element = {<Home />} />
          <Route exact path='/signup' element = {<Signup />} />
          <Route exact path='/login' element = {<Login />} />
          <Route exact path='/createuser' element = {<Signup />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
