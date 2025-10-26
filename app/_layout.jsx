import React from 'react'
import { Stack } from 'expo-router'
import { StatusBar, View } from 'react-native'

const _layout = () => {
  return (
    <>
      <StatusBar barStyle="dark-content" />
      <View style={{ paddingTop: StatusBar.currentHeight }}/>
      <Stack>
        <Stack.Screen name='(tabs)' options={{ headerShown: false }} />
      </Stack>
    </>
  )
}

export default _layout
