import { Tabs } from 'expo-router';
import React from 'react';
import { Image } from "react-native";

const _Layout = () => {
    return (
        <Tabs
            screenOptions={{
                tabBarStyle: {
                    backgroundColor: '#000000', // Tailwind's blue-800
                    },
                tabBarActiveTintColor: '#60A5FA', // Tailwind's blue-400
                tabBarInactiveTintColor: '#9CA3AF', // Tailwind's gray-400
                }}
        >
            <Tabs.Screen
                name = "index"
                options={{
                    title: 'Home',
                    headerShown: false,
                    tabBarIcon: ({focused}) => (
                        <Image 
                            source={require("../../assets/icons/home.png")} 
                            style={{ 
                                width: 24, 
                                height: 24, 
                                tintColor: focused ? 'white' : 'cbd5e1',
                            }} 
                        />
                    )
                }}
            />
             <Tabs.Screen
                name = "scan"
                options={{
                    title: 'Scan',
                    headerShown: false,
                    tabBarIcon: ({focused}) => (
                        <Image 
                            source={require("../../assets/icons/search.png")} 
                            style={{ 
                                width: 24, 
                                height: 24, 
                                tintColor: focused ? 'white' : 'cbd5e1',
                            }} 
                        />
                    )
                }}
            />
             <Tabs.Screen
                name = "settings"
                options={{
                    title: 'Settings',
                    headerShown: false,
                    tabBarIcon: ({focused}) => (
                        <Image 
                            source={require("../../assets/icons/settings.png")} 
                            style={{ 
                                width: 24, 
                                height: 24, 
                                tintColor: focused ? 'white' : 'cbd5e1',
                            }} 
                        />
                    )
                }}
            />
        </Tabs>
    )
}

export default _Layout;