import React from 'react';
import Cinema from './components/CinemaHeader';
import CinemaMain from './components/CinemaMain';
import Feedback from './components/CinemaFooter';

export default function App() {
  const cinema = {
    name: 'Cinema',
    address: 'Address',
    rating: 5.2,
  };


  const feedbacks = [
    { id: 1, user: 'Ali', comment: 'The halls were very comfortable.', rating: 5 },
    { id: 2, user: 'Aysel', comment: 'The sound system is amazing!', rating: 4.5 },
    { id: 3, user: 'Murad', comment: 'The movies started on time.', rating: 5 },
  ];

  const movies = [
    {
      id: 1,
      name: 'Inception',
      genre: 'Sci-Fi',
      director: 'Christopher Nolan',
      finance: 836, 
      description: 'A thief who steals secrets through dream-sharing technology.',
      img: 'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_.jpg',
    },
    {
      id: 2,
      name: 'Interstellar',
      genre: 'Sci-Fi',
      director: 'Christopher Nolan',
      finance: 701,
      description: 'A team of explorers travel through a wormhole in space.',
      img: 'https://m.media-amazon.com/images/M/MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
    },
    {
      id: 3,
      name: 'Avatar',
      genre: 'Fantasy',
      director: 'James Cameron',
      finance: 0,
      description: 'A marine is dispatched to the moon Pandora on a unique mission.',
      img: 'https://upload.wikimedia.org/wikipedia/az/8/8e/Avatar_%28film%2C_2009%29.jpg?utm_source=az.wikipedia.org&utm_campaign=index&utm_content=original',
    },
  ];


  return (
    <header>
      <Cinema {...cinema} /> 

      <div className='movies-section'>
        {movies.map((movie)=>(
          <CinemaMain key={movie.id} {...movie} />
        ))}


      </div>


      <section className='feedback-section'>
        {feedbacks.map((item) => (
          <Feedback
            key={item.id}
            user={item.user}
            comment={item.comment}
            rating={item.rating}
          />
        ))}
      </section>
      

    </header>
  );
}