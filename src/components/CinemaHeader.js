import React from 'react';
import './Program.css';



export default function Cinema(props) {

  return (
    <header className="Information_Section">
        
     
      <div className='Info_Cinema'>
        <h1>{props.name}:</h1>
        
        <p>Address: {props.address}</p>
        <p>Reytinq: {props.rating}</p>
     </div>
    </header>
  )
}