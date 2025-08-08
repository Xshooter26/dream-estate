import {Alert, Image, ScrollView,Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import images from '@/constants/images'
import icons from '@/constants/icons'
import { login } from '@/lib/appwrite'
import { useGlobalContext } from '@/lib/global-provider'
import { Redirect } from 'expo-router'

export default function SignIn() {

  const {refetch,loading, isLogged } = useGlobalContext();

  if(!loading && isLogged) return <Redirect href={'/'} />



  const handleLogin =async() => {
    const result  = await login();

    if(result){

      refetch();
      console.log("Login Success", result);
    }
    else{
      Alert.alert("Login Failed", "Please try again later")
    }
  }
  return (
    <SafeAreaView className='bg-black h-full'>
      <ScrollView contentContainerClassName='h-full'>
        <Image source = {images.onboarding} 
        className='w-full h-4/6 mt-5'
        resizeMode = 'contain' />

        <View className='px-10'>
        <Text className='text-base text-center uppercase
         font-rubik text-black-100'>Welcome to DreamEstate</Text>
        <Text className='text-3xl font-rubik-bold text-black-100 mt-2 text-center'>
          Let&apos;s Get You Closer to {"\n"}
          
           <Text className='text-pink-300'>Your Dream Home </Text>
           
           
           </Text>
           <Text className='text-xl font-rubik-bold text-black-200 mt-12 text-center'>
            Login to DreamState with Google
            </Text>

            <TouchableOpacity onPress={handleLogin} className='bg-white shadow-md 
            shadow-zinc-300 rounded-full w-full py-4 mt-5'>

              <View className=' flex flex-row justify-center items-center'>
              <Image source= {icons.google}  className='w-5 h-5 mr-3'
              resizeMode = 'contain'/>
              <Text className='text-lg font-rubik-medium text-black-300'> Continue with Google</Text>
              </View>
             
            </TouchableOpacity>



        </View>
    
        
      </ScrollView>
   
    </SafeAreaView>
  )
}