// import { router, useLocalSearchParams } from 'expo-router'
// import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
// import { fetchMovieDetails, removeSavedMovie } from '../../../services/api';
// import useFetch from '../../../services/useFetch';
// import { icons } from '../../../constants/icons';
// import { saveMovie } from "../../../services/api";
// import { useEffect, useState } from 'react';

// interface MovieInfoProps {
//   label: string;
//   value?: string | number | null
// }


// const MovieInfo = ({label, value} : MovieInfoProps) => (
//   <View className='flex-col items-start justify-center mt-5'>
//       <Text className='text-light-200 font-normal text-sm'>
//         {label}
//       </Text>
//       <Text className='text-light-100 font-bold text-sm mt-2'>
//         {value || 'N/A'}
//       </Text>
//   </View>
// )

// const MovieDetails = () => {

//   const {id} = useLocalSearchParams();

//   const { data: movie, loading} = useFetch(() => fetchMovieDetails(id as string));

// //   useEffect(() => {
// //   if (movie) {
// //     saveMovie(movie)
// //       .then(() => console.log("Movie saved successfully"))
// //       .catch((error) =>
// //         console.error("Save movie error:", error)
// //       );
// //   }
// // }, [movie]);
// const [isSaved, setIsSaved] = useState(false);
// const [saving, setSaving] = useState(false);
//   return (
//     <View className='bg-primary flex-1'>
//       <ScrollView contentContainerStyle={{
//         paddingBottom: 80
//       }}>
//         <View>
//           <Image source={{ uri: `https://image.tmdb.org/t/p/w500${movie?.poster_path}`}} className='w-full h-[550px]' resizeMode="stretch"/>
//         </View>
//         <View className='flex-col items-start justify-center mt-5 px-5'>
//           <Text className='text-white font-bold text-xl'>${movie?.title}</Text>
//           <View className='flex-row items-center gap-x-1 mt-2'>
//             <Text className='text-light-200 text-sm'>{movie?.release_date?.split('-')[0]}</Text>
//             <Text className='text-light-200 text-sm'>{movie?.runtime}m</Text>
//           </View>
//           <View className='flex-row items-center bg-dark-100 px-2 py-1 rounded-md gap-x-1 mt-2'>
//               <Image source={icons.star} className='size-4' />
//               <Text className='text-white font-bold text-sm'>{Math.round(movie?.vote_average 
//                 ?? 0 )}/10
//                 </Text>
//                 <Text className='text-light-200 text-sm'>
//                   ({movie?.vote_count} votes)

//                 </Text>
//           </View>
//           <MovieInfo label='Overview' value={movie?.overview} />
//           <MovieInfo label='Genres' value={movie?.genres?.map((g) => g.name).join(' - ') || 'N/A'} />
//             <View className='flex flex-row justify-between w-1/2'>
//             <MovieInfo label="Budget" value={`$${movie?.budget / 1_000_000} million`} />
//             <MovieInfo label="Revenue" value={`$${Math.round(movie?.revenue) / 1_000_000}`}></MovieInfo>
//             </View>

//             <MovieInfo label="Production Companies" 
//             value={movie?.production_companies.map((c) => c.name).join(' - ') || 'N/A'} />
//         </View>
//       </ScrollView>
//       <TouchableOpacity className="absolute bottom-5 left-0 right-0 mx-5 bg-accent rounded-lg py-3.5 flex flex-row items-center justify-center z-50" onPress={router.back}>
//         <Image source={icons.arrow} className="size-5 mr-1 mt-0.5 rotate-180" tintColor='#fff' />
//         <Text className='text-white font-semibold text-base'>Go back</Text>
//       </TouchableOpacity>
//     </View>
//   )
// }

// export default MovieDetails

// const styles = StyleSheet.create({})

import { router, useLocalSearchParams } from "expo-router";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useEffect, useState } from "react";

import {
  fetchMovieDetails,
  saveMovie,
  getSavedMovies,
  removeSavedMovie,
} from "../../../services/api";

import useFetch from "../../../services/useFetch";
import { icons } from "../../../constants/icons";

interface MovieInfoProps {
  label: string;
  value?: string | number | null;
}

const MovieInfo = ({ label, value }: MovieInfoProps) => (
  <View className="flex-col items-start justify-center mt-5">
    <Text className="text-light-200 font-normal text-sm">
      {label}
    </Text>
    <Text className="text-light-100 font-bold text-sm mt-2">
      {value || "N/A"}
    </Text>
  </View>
);

const MovieDetails = () => {
  const { id } = useLocalSearchParams();
  const movieId = Array.isArray(id) ? id[0] : id;

  const { data: movie, loading } = useFetch(
    () => fetchMovieDetails(movieId as string)
  );

  const [isSaved, setIsSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  // Check whether this movie is already saved
  useEffect(() => {
    const checkSavedMovie = async () => {
      try {
        const savedMovies = await getSavedMovies();

        const alreadySaved = savedMovies.some(
          (item: any) => Number(item.movieId) === Number(movieId)
        );

        setIsSaved(alreadySaved);
      } catch (error) {
        console.error("Error checking saved movie:", error);
      }
    };

    if (movieId) {
      checkSavedMovie();
    }
  }, [movieId]);

  // Save or remove movie
  const handleSaveMovie = async () => {
    if (!movie || saving) return;

    setSaving(true);

    try {
      if (isSaved) {
        await removeSavedMovie(movie.id);
        setIsSaved(false);
        console.log("Movie removed successfully");
      } else {
        await saveMovie(movie);
        setIsSaved(true);
        console.log("Movie saved successfully");
      }
    } catch (error) {
      console.error("Save/Unsave error:", error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <View className="bg-primary flex-1">
      <ScrollView
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <View>
          <Image
            source={{
              uri: movie?.poster_path
                ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                : undefined,
            }}
            className="w-full h-[550px]"
            resizeMode="stretch"
          />
        </View>

        <View className="flex-col items-start justify-center mt-5 px-5">
          <Text className="text-white font-bold text-xl">
            {movie?.title}
          </Text>

          <View className="flex-row items-center gap-x-1 mt-2">
            <Text className="text-light-200 text-sm">
              {movie?.release_date?.split("-")[0]}
            </Text>
            <Text className="text-light-200 text-sm">
              {movie?.runtime}m
            </Text>
          </View>

          <View className="flex-row items-center bg-dark-100 px-2 py-1 rounded-md gap-x-1 mt-2">
            <Image source={icons.star} className="size-4" />
            <Text className="text-white font-bold text-sm">
              {Math.round(movie?.vote_average ?? 0)}/10
            </Text>
            <Text className="text-light-200 text-sm">
              ({movie?.vote_count} votes)
            </Text>
          </View>

          <MovieInfo label="Overview" value={movie?.overview} />

          <MovieInfo
            label="Genres"
            value={movie?.genres?.map((g: any) => g.name).join(" - ") || "N/A"}
          />

          <View className="flex flex-row justify-between w-1/2">
            <MovieInfo
              label="Budget"
              value={
                movie?.budget
                  ? `$${movie.budget / 1_000_000} million`
                  : "N/A"
              }
            />

            <MovieInfo
              label="Revenue"
              value={
                movie?.revenue
                  ? `$${Math.round(movie.revenue / 1_000_000)} million`
                  : "N/A"
              }
            />
          </View>

          <MovieInfo
            label="Production Companies"
            value={
              movie?.production_companies
                ?.map((c: any) => c.name)
                .join(" - ") || "N/A"
            }
          />

          {/* Save / Unsave Button */}
          <TouchableOpacity
            className={`mt-8 py-4 rounded-lg items-center w-full ${
              isSaved ? "bg-red-500" : "bg-accent"
            }`}
            onPress={handleSaveMovie}
            disabled={saving || loading || !movie}
          >
            <Text className="text-white font-bold text-base">
              {saving
                ? "Please wait..."
                : isSaved
                ? "Remove from Saved"
                : "Save Movie"}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <TouchableOpacity
        className="absolute bottom-5 left-0 right-0 mx-5 bg-accent rounded-lg py-3.5 flex flex-row items-center justify-center z-50"
        onPress={router.back}
      >
        <Image
          source={icons.arrow}
          className="size-5 mr-1 mt-0.5 rotate-180"
          tintColor="#fff"
        />
        <Text className="text-white font-semibold text-base">
          Go back
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default MovieDetails;

const styles = StyleSheet.create({});
