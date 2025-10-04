import { router } from 'expo-router'
import React from 'react'
import { Pressable, Text, View } from 'react-native'

const SignUp = () => {
  return (
    <View>
      <Text>SignUp</Text>
         <Pressable onPress={() => router.push("/(auth)/sign-in")}><Text>Sign In</Text></Pressable>
    </View>
  )
}

export default SignUp