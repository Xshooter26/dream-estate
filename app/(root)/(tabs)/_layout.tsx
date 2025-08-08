import icons from '@/constants/icons';
import { Tabs } from 'expo-router';
import React from 'react'
import { Image, Text, View } from 'react-native'



const TabsIcon = ({focused , icon, title} : {
    focused : boolean,
    icon : any,
    title : string
}) => {
    return (
        <View className='flex-1 mt-3 flex flex-col items-center'>
           <Image source={icon}  tintColor={focused ? 'navy' : 'grey'} 
           resizeMode='center' className='size-7'/>

           <Text className= {`${focused ? 'text-blue-800 font-rubik-medium' : 'text-black-200 font-rubik'} 
           text-xs w-full text-center mt-1`} >
            {title}

           </Text>
        </View>
    )
}
function TabsLayout() {

  return (
    <Tabs
    screenOptions={{
        tabBarShowLabel : false,
        tabBarStyle:{
            backgroundColor : "white",
            position : "absolute",
            borderTopColor : "#0061FF1A",
            borderTopWidth : 1,
            height : 70,
        }
    }}
    >

        <Tabs.Screen
        name='index'
        options={{
            tabBarLabel : "Home",
            headerShown: false,
            tabBarIcon : ({focused}) => (
              <TabsIcon icon={icons.home}  focused = {focused} title='Home'/>
            )
        }}
        />
        <Tabs.Screen
        name='explore'
        options={{
            tabBarLabel : "Explore",
            headerShown: false,
            tabBarIcon : ({focused}) => (
                <TabsIcon icon={icons.search}  focused = {focused} title='Explore'/>
            )
        }}
        />
        <Tabs.Screen
        name='profile'
        options={{
            title:'Profile',
            headerShown: false,
            tabBarIcon : ({focused}) => (
                <TabsIcon icon={icons.person}  focused = {focused} title='Profile'/>
            )
        }}
    />

    </Tabs>
  )
}

export default TabsLayout;