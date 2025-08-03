export interface MoviesProps {
    id: number;
    poster_path: string;
    title: string;
    overview: string;
    genre_ids: number[];
    vote_average: number;
    vote_count: number;
}

export interface GenresCodeProps {
    id: number;
    name: string;
}


const API_KEY = "e0eba9633c6bdbf622aa6932fded15cc";

export async function fetchData() {
    // 장르 코드, 현재 상영작 불러오기
    const [genreRes, movieRes] = await Promise.all([
        fetch(`https://api.themoviedb.org/3/genre/movie/list?api_key=${API_KEY}&language=en-US`),
        fetch(`https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}&language=en-US&page=1`)  
    ])
    const moviesJson = await movieRes.json();
    const genresJson = await genreRes.json();

    return {
        movies: moviesJson.results as MoviesProps[],
        genres: genresJson.genres as GenresCodeProps[]
    };
}