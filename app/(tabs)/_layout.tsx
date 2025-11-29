import {View, Text} from 'react-native'
import { Redirect, Slot} from "expo-router";

export default function _Layout() {

    const isAuthenticate= false;
    if (!isAuthenticate) return <Redirect href="/sign-in" />
    return <Slot />
}
