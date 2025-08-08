import { useGlobalContext } from '@/lib/global-provider'
import { Redirect, Slot } from 'expo-router';
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import { ActivityIndicator } from 'react-native';

function AppLayout() {

    const {loading, isLogged} = useGlobalContext();
 
    if(loading){
        return (
            <SafeAreaView className='bg-black h-full flex justify-center items-center'>

    <ActivityIndicator className="text-primary-300" size="large" />
                </SafeAreaView>
        )
    }


    if(!isLogged){
        return <Redirect href='/sign-in'/>
    }


    return <Slot/>
}

export default AppLayout