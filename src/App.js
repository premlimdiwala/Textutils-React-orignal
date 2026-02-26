import { useState } from 'react';
import './App.css';
// import About from './components/About';
import Navbar from './components/Navbar'
import TextForm from './components/TextForm';
import Alert from './components/Alert';
import {
  // BrowserRouter as Router,
  // Routes,
  // Route,
  // Link
} from "react-router-dom";

function App() {

  const [mode, setMode] = useState('light');
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type
    });
    setTimeout(() => {
      setAlert(null)
    }, 1500);
  }
  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
      document.body.style.backgroundColor = '#212529';
      showAlert("Dark Mode Activated", "success");
    } else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
      showAlert("Light Mode Activated", "success");
    }
  };
  const redToggleBtn = () => {
    if (mode !== 'red') {
      setMode('red');
      document.body.style.backgroundColor = '#dc3545';
      showAlert("Red Mode Activated", "success");
    } else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
      showAlert("Light Mode Activated", "success");
    }
  };
  return (
    <>
      

        <Navbar title="TextUtils" about="About" mode={mode} toggleMode={toggleMode} redToggleBtn={redToggleBtn} />
        <Alert alert={alert} />

        <div className="container">
         
              
            {/* <About /> */}
          <TextForm heading="Enter The Heading" showAlert={showAlert} mode={mode} />
        </div>
      
    </>
  );
}

export default App;
