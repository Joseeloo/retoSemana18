import { useParams } from 'react-router-dom';
import { movies } from '../../assets/movies';

const MovieDetail = () => {
  const { id } = useParams();
  const movie = movies.find(m => m.id === id);

  if (!movie) return <p>Película no encontrada</p>;

  return (
    <div>
      <h2>{movie.title}</h2>
      <img src={movie.image} alt={movie.title} />
      <p>{movie.description}</p>
    </div>
  );
};

export default MovieDetail;
