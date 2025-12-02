import { movies } from '../../assets/movies';
import MovieCard from '../../components/MovieCard';

const Home = () => (
  <div>
    <h2>Películas</h2>
    <div className="grid">
      {movies.map(movie => <MovieCard key={movie.id} movie={movie} />)}
    </div>
  </div>
);

export default Home;
