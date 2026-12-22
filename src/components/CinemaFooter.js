import React from 'react';
import './Program.css';

export default function Feedback(props) {
  const hasRating = props.rating > 0;

  return (
    <div className='feedback-card'>
      <div className='feedback-header'>
        <h3>{props.user}</h3>
        {
          hasRating && (
            <span className='feedback-rating'>
              ★ {props.rating}
            </span>
          )
        }
      </div>

      {
        props.comment && (
          <p className='feedback-comment'>{props.comment}</p>
        )
      }
    </div>
  );
}