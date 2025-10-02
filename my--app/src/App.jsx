import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import './App.css'

import Cars from './main.jsx'

function  Car(){
  return (
    <>
      <h1>Car Component</h1>
      <p>This is a car component.</p>
    </>
  );
}

export {Car};

function CarProp(props){
  return (
    <>
    <h1>This is a {props.color} car </h1>
    <p>
      It is a {props.color} car with {props.wheels} wheels.
    <Car/>
    <Cars/>

    </p>
    </>

  );

}


export default CarProp;





