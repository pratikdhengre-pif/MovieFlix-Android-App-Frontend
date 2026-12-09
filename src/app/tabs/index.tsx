// import { useRouter } from "expo-router";
// import { ActivityIndicator, FlatList, Image, ScrollView, Text, View } from "react-native";
// import MovieCard from "../../../components/movieCard";
// import SearchBar from "../../../components/searchBar";
// import { icons } from "../../../constants/icons";
// import { images } from "../../../constants/images";
// // import { fetchMovies } from "../../../services/api";
// // import { getTrendingMovies } from "../../../services/appwrite";
// import useFetch from "../../../services/useFetch";
// import TrendingCard from "../../../components/TrendingCard";
// import { fetchMovies, getSavedMovies } from "../../../services/api";




// export default function Index() {

//   const router = useRouter();

//   const {
//       data: trendingMovies,
//       loading: trendingLoading,
//       error: trendingError
//   } = useFetch(getSavedMovies);

//   const { data: movies,
//     loading: moviesLoading,
//     error: moviesError } = useFetch(() => fetchMovies({
//       query: ''
//     }
//     ))

//   return (
//     <View className="flex-1 bg-primary">
//       <Image source={images.bg} className="absolute w-full h-full z-0" />

//       <ScrollView className="flex-1 px-5" showsVerticalScrollIndicator={false} contentContainerStyle={{ minHeight: "100%", paddingBottom: 10 }}>
//         <Image source={icons.logo} className="w-12 h-10 mt-20 mb-5 mx-auto" />

//         {moviesLoading || trendingLoading? (
//           <ActivityIndicator
//           size="large"
//           color="#0000ff"
//           className="mt-10 self-center"
//           />

//         ) : moviesError || trendingError? (
//             <Text>Error: {moviesError?.message || trendingError?.message}</Text> 
//         ) : (
//           <View className="flex-1 mt-5">
//           <SearchBar
//             onPress={() => router.push("/tabs/search")}
//             placeholder="Search for a movie"

//           />

//           {trendingMovies && (
//             <View className="mt-10">
//               <Text className="text-lg text-white font-bold mb-3">Trending Movies</Text>
//                </View>
//           )}
//           <>

//           <FlatList 
//           horizontal
//           showsHorizontalScrollIndicator={false}
//           ItemSeparatorComponent={() => <View className="w-4"/>}
//           className="mb-4 mt-3" 
//           data={trendingMovies} 
//           renderItem={({ item, index}) => (
//               <TrendingCard movie={item} index={index}/>
//           )}
//           // keyExtractor={(item) => item.movie_id.toString()}
//           keyExtractor={(item) => item.movieId?.toString() ?? item.id?.toString()}
//           />

//           <Text className="text-lg text-white font-bold mt-5 mb-3">Latest Movies</Text>

//           <FlatList
//           data={movies}
//           renderItem={({ item }) => (
//             <MovieCard
//              {...item}
//             />
//           )}
//           keyExtractor={(item) => item.id.toString()}
//           // keyExtractor={(item) => item.id?.toString() ?? item.id?.toString()}

//           numColumns={3}
          
//           columnWrapperStyle={{
//             justifyContent: 'flex-start',
//             gap: 20, 
//             paddingRight: 5,
//             marginBottom: 10
//           }}
//           className="mt-2 pb-32"
//           scrollEnabled={false}
//           />
//           </>
//         </View>
//         )}

//         <View className="flex-1 mt-5">
//           <SearchBar
//             onPress={() => router.push("/tabs/search")}
//             placeholder="Search for a movie"

//           />

//         </View> 
//       </ScrollView>

//     </View>

//   );
// }

// // import { Text, View } from 'react-native';

// // export default function Index() {
// //   return (
// //     <View className="flex-1 justify-center items-center bg-black">
// //       <Text className="text-4xl font-bold text-red-500">
// //         NativeWind Working!
// //       </Text>
// //     </View>
// //   );
// // }


import { useRouter } from "expo-router";
import {
  ActivityIndicator,
  FlatList,
  Image,
  ScrollView,
  Text,
  View,
} from "react-native";

import MovieCard from "../../../components/movieCard";
import SearchBar from "../../../components/searchBar";
import TrendingCard from "../../../components/TrendingCard";
import { icons } from "../../../constants/icons";
import { images } from "../../../constants/images";
import { fetchMovies, getSavedMovies } from "../../../services/api";
import useFetch from "../../../services/useFetch";
import { useCallback } from "react";
import { useFocusEffect } from "expo-router";

export default function Index() {
  const router = useRouter();

  const {
    data: savedMovies,
    loading: savedLoading,
    error: savedError,
    refetch,
  } = useFetch(getSavedMovies, false);

  const fetchLatestMovies = useCallback(
  () => fetchMovies({ query: "" }),
  []
);

  const {
    data: movies,
    loading: moviesLoading,
    error: moviesError,
  } = useFetch(fetchLatestMovies);

  useFocusEffect(
  useCallback(() => {
    refetch();
  }, [refetch])
);

  return (
    <View className="flex-1 bg-primary">
      <Image
        source={images.bg}
        className="absolute w-full h-full z-0"
      />

      <ScrollView
        className="flex-1 px-5"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          minHeight: "100%",
          paddingBottom: 10,
        }}
      >
        <Image
          source={icons.logo}
          className="w-12 h-10 mt-20 mb-5 mx-auto"
        />

        <SearchBar
          onPress={() => router.push("/tabs/search")}
          placeholder="Search for a movie"
        />

        {(moviesLoading || savedLoading) ? (
          <ActivityIndicator
            size="large"
            color="#0000ff"
            className="mt-10 self-center"
          />
        ) : (moviesError || savedError) ? (
          <Text className="text-white mt-5">
            Error: {moviesError?.message || savedError?.message}
          </Text>
        ) : (
          <View className="flex-1 mt-5">
            <Text className="text-lg text-white font-bold mb-3">
              Saved Movies
            </Text>

            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              ItemSeparatorComponent={() => <View className="w-4" />}
              className="mb-4 mt-3"
              data={savedMovies ?? []}
              renderItem={({ item, index }) => (
                <TrendingCard movie={item} index={index} />
              )}
              keyExtractor={(item, index) =>
                String(item.movieId ?? item.id ?? index)
              }
            />

            <Text className="text-lg text-white font-bold mt-5 mb-3">
              Latest Movies
            </Text>

            <FlatList
              data={movies ?? []}
              renderItem={({ item }) => <MovieCard {...item} />}
              keyExtractor={(item, index) =>
                String(item.id ?? index)
              }
              numColumns={3}
              columnWrapperStyle={{
                justifyContent: "flex-start",
                gap: 20,
                paddingRight: 5,
                marginBottom: 10,
              }}
              className="mt-2 pb-32"
              scrollEnabled={false}
            />
          </View>
        )}
      </ScrollView>
    </View>
  );
}

