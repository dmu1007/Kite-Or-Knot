import { icons } from '@/constants/icons'
import { Tabs } from 'expo-router'
import React from 'react'
import { Image, StyleSheet } from 'react-native'

const _layout = () => {
  return (
    <Tabs>
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          headerShown: false,
          tabBarIcon:(props) => {
              return(
                <Image source={icons.home}></Image>
              )
          },
        }}
        />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          headerShown: false,
          tabBarIcon:(props) => {
            return(
              <Image source={icons.person}></Image>
            )
              
          },
        }}
        
        />
      <Tabs.Screen
        name="search"
      
        options={{
          title: 'Search',
          headerShown: false,
          tabBarIcon: () => {
            return(
              <Image source={icons.search}></Image>
            )
          }
        }}
        />
    </Tabs>
  )
}

export default _layout

const styles = StyleSheet.create({})

