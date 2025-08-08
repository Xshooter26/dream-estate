import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { router, useLocalSearchParams } from 'expo-router'
import { categories } from '@/constants/data';

const Filters = () => {
    const params = useLocalSearchParams<{filter?: string}>();

    const [selectedCategory, setSelectedCategory] = useState(params.filter || 'All');

    const handleCategoryPress = (category: string) => {

        if (selectedCategory === category){
setSelectedCategory('All');
router.setParams({filter: 'All'});
return;
        }
        setSelectedCategory(category);
        router.setParams({filter: category});
    }

  return (
 <ScrollView horizontal showsHorizontalScrollIndicator={false} 
 className="mt-3 mb-2">

    {categories.map((item, index) => (
        <TouchableOpacity key={index} onPress={() => handleCategoryPress(item.category)}>
            <Text className={`px-4 py-2
                 ${selectedCategory === item.category ? 
                 'bg-blue-900 text-white rounded-full font-rubik-medium' : 'bg-primary-100 rounded-full font-rubik'}`}>
                {item.title}
            </Text>
        </TouchableOpacity>
    ))}

    </ScrollView>
  )
}

export default Filters