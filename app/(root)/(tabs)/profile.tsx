import { View, Text, ScrollView, Image, TouchableOpacity, ImageSourcePropType, Alert,  } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import icons from '@/constants/icons'
import images from '@/constants/images'
import { settings } from '@/constants/data'
import { useGlobalContext } from '@/lib/global-provider'
import { logout } from '@/lib/appwrite'



interface SettingsItemProps{
icon : ImageSourcePropType;
title : string;
onPress? : () => void;
textStyle? : any;
showArrow? : boolean;
}


const SettingItem = ({icon, title, onPress, textStyle, showArrow} : SettingsItemProps) => (
  <TouchableOpacity onPress={onPress} className="flex-row items-center justify-between mt-5 py-3 px-4 bg-gray-200 rounded-lg">
    <View className="flex-row items-center gap-3">
      <Image source={icon} className="size-6" />
      <Text className={`text-lg font-rubik-medium
         text-black-300 ${textStyle}`}>{title}</Text>
    </View>



    {showArrow && <Image source={icons.rightArrow} className="size-6" />}
    </TouchableOpacity>
    
)


const Profile = () => {

  const {user, refetch} = useGlobalContext();
  const handleLogout = async() =>{
    const result = await logout();


    if(result){
      Alert.alert("Logout", "Logout Successfully")
          refetch();
    }


    else{
      Alert.alert("Error", "Error Occured While Logging out")

    }

  }
  return (
   <SafeAreaView className='h-full bg-white'>
<ScrollView showsHorizontalScrollIndicator = {false} 
contentContainerClassName='pb-32 px-7'>


  <View className="flex flex-row items-center justify-between mt-5">
    <Text className="text-2xl font-rubik-bold">Profile</Text>
    <Image source={icons.bell} className='size-6'/>
  </View>


  <View className="flex-row justify-center flex mt-5">
    <View className="flex flex-col items-center relative mt-5">
      <Image source={{uri:user?.avatar}} 
      className="size-44 relative rounded-full" />

      <TouchableOpacity className='absolute bottom-12 right-2'>
        <Image source={icons.edit} className="size-9 text-black" />
      </TouchableOpacity>

      <Text className="text-lg font-rubik-bold mt-2">{user?.name}</Text>
      <Text className="text-sm font-rubik-regular text-gray-400">@{user?.email}</Text>

    </View>
  </View>


  <View className="flex flex-col mt-10">
    <SettingItem icon={icons.calendar} title="My Bookings" 
    onPress={() => {} } showArrow = {true}/>

    <SettingItem icon={icons.wallet} title="Payments"
     onPress={() => {}} showArrow = {true}/>
  </View>

  <View className="flex flex-col mt-5 border-t pt-5 border-primary-200">
    {settings.slice(2).map((item, index) => (
      <SettingItem key={index} icon={item.icon} title={item.title} 
      onPress={() => {}} showArrow = {true} />
    ))}
  </View>

  <View className="flex flex-col mt-6 border-t pt-5">
    <SettingItem icon={icons.logout} title="Logout" 
    onPress={handleLogout} textStyle="text-danger" showArrow = {false}/>
    <SettingItem icon={icons.filter} title="Delete Account" 
    onPress={() => {}} textStyle="text-danger" showArrow = {false}/>
  </View>




  </ScrollView>


    </SafeAreaView>
  )
}

export default Profile