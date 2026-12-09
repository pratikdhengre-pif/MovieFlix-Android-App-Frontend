// //track the searches made by the user
// import { Client, Databases, ID, Query } from 'react-native-appwrite';

// const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!;
// const COLLECTION_ID = process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_ID!;


// const client = new Client()
// .setEndpoint('https://sgp.cloud.appwrite.io/v1')
// .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!)

// const database = new Databases(client);

// export const updateSearchCount  = async (query: string, movie: Movie) => {
//     try {

//     const result = await database.listDocuments(DATABASE_ID, COLLECTION_ID,  [
//         Query.equal('searchTerm', query)
//     ])

//     console.log(result);

//     // check if a record of that searh has already been stored
//     if(result.documents.length > 0) {
//         const existingMovie = result.documents[0];

//         await database.updateDocument(
//             DATABASE_ID,
//             COLLECTION_ID,
//             existingMovie.$id,
//             {
//                 count: existingMovie.count+1
//             }
//         )
//     } else {
//         await database.createDocument(DATABASE_ID, COLLECTION_ID, ID.unique(), {
//             searchTerm: query,
//             movie_id: movie.id,
//             count: 1,
//             title: movie.title,
//             poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`
//         })
//     }
// } catch(error) {
//     console.log(error);
//     throw error;
// }

//     // if a document is found increment the searchCount field
//     //if no document is found c
//     //create a new document in Appwrite databse -> 1
// }

// export const getTrendingMovies = async (): Promise<TrendingMovie[] | undefined>  => {
//     try {
//         const result = await database.listDocuments(DATABASE_ID, COLLECTION_ID,  [
//         Query.limit(5),
//             Query.orderDesc('count'),
//     ])

//     return result.documents as unknown as TrendingMovie[];

//     } catch(error) {
//         console.log(error);
//         return undefined;
//     }
// }

// Search tracking and trending movies using Spring Boot + MySQL

// import {
//     saveSearch,
//     getSavedMovies,
// } from './api';

// export const updateSearchCount = async (
//     query: string,
//     movie: Movie
// ) => {
//     try {
//         if (!query.trim()) return;

//         await saveSearch(query);
//     } catch (error) {
//         console.error('Error saving search:', error);
//     }
// };

// export const getTrendingMovies = async (): Promise<TrendingMovie[] | undefined> => {
//     try {
//         const movies = await getSavedMovies();

//         return movies as TrendingMovie[];
//     } catch (error) {
//         console.error('Error fetching movies:', error);
//         return undefined;
//     }
// };
