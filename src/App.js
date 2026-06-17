import { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import Alert from './components/Alert';
//import About from './components/About';
function App() {
  const[mode,setMode]=useState('light');
  const [alert, setalert] = useState(null);
  const showalert=(message,type)=>{
    setalert({
      msg:message,
      type:type
    })
    setTimeout(() => {
      setalert(null);
    }, 1500);
  }
  const toggleMode=()=>{
    if(mode==='light'){
      setMode('dark');
      document.body.style.backgroundColor='#042742';
      showalert("Dark Mode has been enabled","success");
      //document.title='TextUtils-Dark Mode'
    }
    else{
      setMode('light');
      document.body.style.backgroundColor='white'
      showalert("Light Mode has been enabled","success");
      //document.title='TextUtils-Light Mode'
    }
  }
  return (
    <>
    <Navbar title="TextUtils" aboutText="About" mode={mode} toggleMode={toggleMode}/>
    <Alert alert={alert}/>
    <div className="container">
      <TextForm showalert={showalert} heading="Enter the text to analyze below" mode={mode}/>
      {/*<About/>*/}
    </div>
    </>
  );
}
export default App;