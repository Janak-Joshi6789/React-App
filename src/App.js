import './App.css';
import Navbar from './components/Navbar';
import Textform from './components/Textform';
function App() {
  return (
    <>
    <Navbar title="jdsgdghs" aboutText="AboutUs" homeText="Home"/>
    <div className='container'>
      <h2>
        Enter the text to analyze
      </h2>
      <Textform/>
    </div>
    
 </>
  );
}

export default App;
