import React from 'react';
import './Program.css';

export default function CinemaMain(props) {
  const finance = props.finance ? props.finance : 0;
  const hasFinance = finance > 0;

  return (
    <main className='movie-card'>
      

      <h2>{props.name}</h2>
      <p><strong>Genre:</strong> {props.genre}</p>
      <p><strong>Director:</strong> {props.director}</p>

      {
        hasFinance && (
          <span className='finance-badge'>
            Finance: {finance}
          </span>
        )
      }

      {
         !hasFinance && (
          <span className='finance-empty'>
            No info
          </span>
        )
      }

      {
        props.description && (
          <p className='movie-desc'>{props.description}</p>
        )
      }
    </main>
  );
}