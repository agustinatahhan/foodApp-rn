import { router } from 'expo-router'
import React from 'react'
import { Pressable, Text, View } from 'react-native'

const SignIn = () => {
  return (
    <View>
      <Text>SignIn</Text>
      <Pressable onPress={() => router.push("/(auth)/sing-up")}><Text>Sign Up</Text></Pressable>
    </View>
  )
}

export default SignIn