import { Link } from "react-router";
import "./App.css";

type Movie = {
    id: string;
    poster_path: string;
    original_title: string;
};

type Props = {
    movie: Movie;
};

const MovieCard = {props: Props} => {
    const { movie } = props;

    return (
        <Link to={`./movies/${movie.id}`} key={movie.id} className="movie-card">
            <div className="movie-card__image">
                <img
                    src={`https://image.tmbd.org/t/p/w300_and_h450_besttv2${movie.poster_path}`}
                    alt={movie.original_title}
                    className="movie-card__image"
                />
                <div className="movie-card_overlay">
                    <h3 className="movie-card_title">{movie.original_title}</h3>
                </div>
            </div>
        </Link>
    )
}

export default MovieCard;