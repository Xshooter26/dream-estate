
import { Card, FeaturedCard } from "@/components/Cards";
import Filters from "@/components/Filters";
import NoResults from "@/components/NoResults";
import Searchbar from "@/components/SearchBar";
import icons from "@/constants/icons";
import images from "@/constants/images";
import { getLatestProperties, getProperties } from "@/lib/appwrite";
import { useGlobalContext } from "@/lib/global-provider";
import seed from "@/lib/seed";
import { useAppwrite } from "@/lib/useAppWrite";
import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect } from "react";
import { ActivityIndicator, Button, FlatList, Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function Index() {

  const {user} = useGlobalContext();
  const params = useLocalSearchParams<{query?: string; filter?: string}>();
  const {data : latestProperties, 
    loading: latestPropertiesLoading} =useAppwrite({
    fn: getLatestProperties
  })

  const {data : properties, loading, refetch} = useAppwrite({
    fn:getProperties,
    params:{
      filter : params.filter!,
      query: params.query!,
      limit:6
    },
    skip:true
  })

  const handlePress = (id: string) => router.push(`/properties/${id}`)

  useEffect(() => {
    refetch({
      filter : params.filter!,
      query : params.query!,
      limit : 6
    });
  
   
  }, [params.filter, params.query])
  


  return (
    <SafeAreaView className="bg-white h-full">
      <FlatList data={properties}
       renderItem={({item}) =><Card item = {item} onPress = {() => handlePress(item.$id)}/>}
       keyExtractor={(item) => item.$id}
       numColumns={2}
       contentContainerClassName="pb-32"
       columnWrapperClassName="flex gap-5 px-5"
       showsVerticalScrollIndicator={false}
       ListEmptyComponent={
        loading ? (
          <ActivityIndicator size="large" className="text-primary-300 mt-5" />
        ) : 
          <NoResults />
        
       }
       ListHeaderComponent={
         <View className="px-5">
        <View className="flex flex-row items-center justify-between mt-5">
          <View className="flex flex-row items-center ">

            <Image source={{uri : user?.avatar}} className="w-10 h-10 rounded-full" />
            <View className="flex flex-col items-start ml-2 justify-center">

              <Text className="text-xs font-semibold ml-2">Good Morning</Text>
              <Text className="text-base font-rubik-medium ml-2">{user?.name}</Text>

            </View>

          </View>

          
            <Image source={icons.bell} className="w-6 h-6 ml-2" />
        </View>
         <Searchbar />


      <View className="my-5">
        <View className="flex flex-row items-center justify-between">
          <Text className="text-xl font-rubik-bold text-black-300">Featured</Text>

          <TouchableOpacity>
            <Text className="text-primary-300 font-rubik-semibold">See All</Text>
          </TouchableOpacity>
        </View>
        {latestPropertiesLoading ? 
        <ActivityIndicator size={"large"} className="text-primary-300 mt-5" /> 
        : !latestProperties || latestProperties.length === 0 ? <NoResults/> : (

        <FlatList data={latestProperties}
         renderItem={({item}) =><FeaturedCard item = {item} onPress = {() => handlePress(item.$id)}/>}
         keyExtractor={(item) => item.$id}
         horizontal
         bounces= {false}
         showsHorizontalScrollIndicator={false}
         contentContainerClassName="flex gap-5 mt-5"
         className="gap-5"
         />
        )}
        </View>


         <View className="flex flex-row items-center justify-between">
          <Text className="text-xl font-rubik-bold text-black-300">Recommended For You</Text>

          <TouchableOpacity>
            <Text className="text-primary-300 font-rubik-semibold">See All</Text>
          </TouchableOpacity>
          
        </View>

        <Filters/>

      </View>
       }
/>
     



  </SafeAreaView>
  );
}
