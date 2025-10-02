import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

function  Cars(){
  return (
    <>
      <h1>Car Component</h1>
      <p>This is a car component from main.js</p>
    </>
  );
}

export default Cars;
