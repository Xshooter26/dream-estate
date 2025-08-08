import { View, Text, Image, TextInput, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { router, useLocalSearchParams, usePathname } from 'expo-router'
import icons from '@/constants/icons';
import {useDebouncedCallback} from 'use-debounce';

export default function Searchbar() {

    const path = usePathname();
    const params = useLocalSearchParams<{query? : string}>();
    const [search, setSearch] = useState(params.query);

    const debouncedSearch = useDebouncedCallback((text: string) => 
       router.setParams({query: text}), 500)


    const handleSearch = (text: string) => {
        setSearch(text);
        debouncedSearch(text);
    };

  return (
    <View className='flex flex-row items-center justify-between w-full bg-accent-100 px-4 py-2 mt-5 rounded-lg border border-primary-100'>

      <View className="flex-1 flex flex-row items-center justify-start z-50">
        <Image source={icons.search} className="w-5 h-5" />
        <TextInput 
        value={search}
        onChangeText = {handleSearch}
        placeholder="Search for a property"
        className="ml-2 text-base font-rubik-medium"
        />
      </View>

      <TouchableOpacity>
        <Image source={icons.filter} className="w-5 h-5" />
      </TouchableOpacity>
    </View>
  )
}