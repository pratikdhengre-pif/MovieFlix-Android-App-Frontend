import { FlatList, Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { icons } from '../../../constants/icons'
import { images } from '../../../constants/images'
import MovieCard from '../../../components/movieCard'
import MovieDetails from '../movies/[id]'

const saved = () => {
  return (
    <View className='flex-1 bg-primary'>
      <Image source={images.bg}
      className='flex-1 absolute w-full z-0'
      resizeMode="cover"
       />

       <FlatList
       data={movies}
       renderItem={({ item }) => <MovieCard {...item}/>}
        />
          
        </View>
  )
}

export default saved

const styles = StyleSheet.create({})