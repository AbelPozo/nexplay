import { Game } from "../types/Game.js";
import { Movie } from "../types/Movie.js";
import { Series } from "../types/Series.js";

export class CatalogController {

    constructor() {
        this.games = [];
        this.movies = [];
        this.series = [];
    }

    async LoadCatalog() {

        const gamesResponse = await fetch("/data/games.json");
        const gamesData = await gamesResponse.json();

        const moviesResponse = await fetch("/data/movies.json");
        const moviesData = await moviesResponse.json();

        const seriesResponse = await fetch("/data/series.json");
        const seriesData = await seriesResponse.json();

        this.games = gamesData.map(game =>
            new Game(
                game.id,
                game.title,
                game.description,
                game.genre,
                game.platform,
                game.image,
                game.featured
            )
        );

        this.movies = moviesData.map(movie =>
            new Movie(
                movie.id,
                movie.title,
                movie.description,
                movie.genre,
                movie.year,
                movie.duration,
                movie.image,
                movie.featured
            )
        );

        this.series = seriesData.map(series =>
            new Series(
                series.id,
                series.title,
                series.description,
                series.genre,
                series.year,
                series.seasons,
                series.episodes,
                series.image,
                series.featured
            )
        );

    }

}