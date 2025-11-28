import {View, Text} from 'react-native'
import React from 'react'
import {Slot} from "expo-router";


export default function _Layout() {
    return (
        <View>
            <Text>Auth_Layout</Text>
            <Slot/>
        </View>
    )
}
