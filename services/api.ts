// // export const TMDB_CONFIG = {
// //     BASE_URL: 'https://api.themoviedb.org/3',
// //     API_KEY: process.env.EXPO_PUBLIC_MOVIE_API_KEY,
// //     headers: {
// //         accept: 'application/json',
// //         Authorization: `Bearer ${process.env.EXPO_PUBLIC_MOVIE_API_KEY}`
// //     }
// // }
// // export const BACKEND_CONFIG = {
// //     BASE_URL: process.env.EXPO_PUBLIC_API_URL
// // };

// // type MovieToSave = {
// //     id: number;
// //     title: string;
// //     poster_path: string | null;
// // };

// // export const fetchMovies = async({query} : {query: string}) => {
// //     const endpoint = query
// //     ? `${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
// //     : `${TMDB_CONFIG.BASE_URL}/discover/movie?sort_by=popularity.desc`;

// //     const response = await fetch(endpoint, {
// //         method: 'GET',
// //         headers : TMDB_CONFIG.headers, 
// //     });

// //     if(!response.ok) {
// //         throw new Error(`Failed to fetch movies: ${response.statusText}`);
// //     }
// //     //  console.log('API Status:', response.status);

// //     const data = await response.json();


// // // console.log('API Response:', data);
// // // console.log('Movies:', data.results);

// //     return data.results;
// // }

// // export const fetchMovieDetails = async (movieId: string): Promise<MovieDetails> => {
// //     try {
// //         const response = await fetch(`${TMDB_CONFIG.BASE_URL}/movie/${movieId}?api_key=${TMDB_CONFIG.API_KEY}`, {
// //             method: 'GET',
// //             headers: TMDB_CONFIG.headers,
// //         });

// //         if(!response.ok) throw new Error('Failed to fetch movie details');

// //         const data = await response.json(); 

// //         return data;
// //     } catch(error) {
// //         console.log(error);
// //         throw error;
// //     }
// // }

// // // Save selected movie in PostgreSQL
// // export const saveMovie = async (movie: MovieToSave) => {

// //     if (!BACKEND_CONFIG.BASE_URL) {
// //         throw new Error('Backend API URL is not configured');
// //     }

// //     const response = await fetch(
// //         `${BACKEND_CONFIG.BASE_URL}/api/movies`,
// //         {
// //             method: 'POST',
// //             headers: {
// //                 'Content-Type': 'application/json',
// //             },
// //             body: JSON.stringify({
// //                 movieId: movie.id,
// //                 title: movie.title,
// //                 posterUrl: movie.poster_path,
// //             }),
// //         }
// //     );

// //     if (!response.ok) {
// //         throw new Error(`Failed to save movie: ${response.status}`);
// //     }

// //     return response.json();
// // };

// // // Save search keyword in PostgreSQL
// // export const saveSearch = async (searchTerm: string) => {

// //     if (!BACKEND_CONFIG.BASE_URL) {
// //         throw new Error('Backend API URL is not configured');
// //     }

// //     const response = await fetch(
// //         `${BACKEND_CONFIG.BASE_URL}/api/searches`,
// //         {
// //             method: 'POST',
// //             headers: {
// //                 'Content-Type': 'application/json',
// //             },
// //             body: JSON.stringify({
// //                 searchTerm: searchTerm,
// //             }),
// //         }
// //     );

// //     if (!response.ok) {
// //         throw new Error(`Failed to save search: ${response.status}`);
// //     }

// //     return response.json();
// // };

// // // Get all saved movies from PostgreSQL
// // export const getSavedMovies = async () => {

// //     if (!BACKEND_CONFIG.BASE_URL) {
// //         throw new Error('Backend API URL is not configured');
// //     }

// //     const response = await fetch(
// //         `${BACKEND_CONFIG.BASE_URL}/api/movies`
// //     );

// //     if (!response.ok) {
// //         throw new Error(`Failed to fetch saved movies: ${response.status}`);
// //     }

// //     return response.json();
// // };

// // import { saveSearch, getSavedMovies } from './api';

// // Track searches using Spring Boot + MySQL
// export const updateSearchCount = async (
//     query: string,
//     movie: Movie
// ) => {
//     try {
//         if (!query.trim()) return;

//         await saveSearch(query);

//     } catch (error) {
//         console.error('Error updating search count:', error);
//     }
// };

// // Get saved movies from MySQL
// export const getTrendingMovies = async (): Promise<TrendingMovie[] | undefined> => {
//     try {
//         const result = await getSavedMovies();

//         return result as TrendingMovie[];

//     } catch (error) {
//         console.error('Error fetching trending movies:', error);
//         return undefined;
//     }
// };



export const TMDB_CONFIG = {
    BASE_URL: 'https://api.themoviedb.org/3',
    API_KEY: process.env.EXPO_PUBLIC_MOVIE_API_KEY,
    headers: {
        accept: 'application/json',
        Authorization: `Bearer ${process.env.EXPO_PUBLIC_MOVIE_API_KEY}`,
    },
};

export const BACKEND_CONFIG = {
    BASE_URL: process.env.EXPO_PUBLIC_API_URL,
};

type MovieToSave = {
    id: number;
    title: string;
    poster_path: string | null;
};

export const fetchMovies = async ({ query }: { query: string }) => {
    const endpoint = query
        ? `${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
        : `${TMDB_CONFIG.BASE_URL}/discover/movie?sort_by=popularity.desc`;

    const response = await fetch(endpoint, {
        method: 'GET',
        headers: TMDB_CONFIG.headers,
    });

    if (!response.ok) {
        throw new Error(`Failed to fetch movies: ${response.statusText}`);
    }

    const data = await response.json();
    return data.results;
};

export const fetchMovieDetails = async (
    movieId: string
): Promise<MovieDetails> => {
    const response = await fetch(
        `${TMDB_CONFIG.BASE_URL}/movie/${movieId}?api_key=${TMDB_CONFIG.API_KEY}`,
        {
            method: 'GET',
            headers: TMDB_CONFIG.headers,
        }
    );

    if (!response.ok) {
        throw new Error('Failed to fetch movie details');
    }

    return response.json();
};

// Save selected movie in MySQL through Spring Boot
export const saveMovie = async (movie: MovieToSave) => {
    if (!BACKEND_CONFIG.BASE_URL) {
        throw new Error('Backend API URL is not configured');
    }

    const response = await fetch(
        `${BACKEND_CONFIG.BASE_URL}/api/movies`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                movieId: movie.id,
                title: movie.title,
                // posterUrl: movie.poster_path,
                posterUrl: movie.poster_path
          ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
          : null,
            }),
        }
    );

    if (!response.ok) {
        throw new Error(`Failed to save movie: ${response.status}`);
    }

    return response.json();
};

// Save search keyword in MySQL through Spring Boot
export const saveSearch = async (searchTerm: string) => {
    if (!BACKEND_CONFIG.BASE_URL) {
        throw new Error('Backend API URL is not configured');
    }

    const response = await fetch(
        `${BACKEND_CONFIG.BASE_URL}/api/searches`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ searchTerm }),
        }
    );

    if (!response.ok) {
        throw new Error(`Failed to save search: ${response.status}`);
    }

    return response.json();
};

// Get saved movies from MySQL
export const getSavedMovies = async () => {
    if (!BACKEND_CONFIG.BASE_URL) {
        throw new Error('Backend API URL is not configured');
    }

    const response = await fetch(
        `${BACKEND_CONFIG.BASE_URL}/api/movies/getAllMovies`
    );

    if (!response.ok) {
        throw new Error(`Failed to fetch saved movies: ${response.status}`);
    }

    return response.json();
};

export const removeSavedMovie = async (movieId: number) => {
  const response = await fetch(
    `${BACKEND_CONFIG.BASE_URL}/api/movies/${movieId}`,
    {
      method: "DELETE",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to remove movie");
  }

  return true;
};
