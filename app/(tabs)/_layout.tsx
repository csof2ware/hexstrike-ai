import {View, Text} from 'react-native'

import {Navigator, Redirect} from "expo-router";
import Slot = Navigator.Slot;
import Interceptors from "undici-types/interceptors";
import redirect = Interceptors.redirect;

export default function _Layout() {

    const isAuthenticate= false;
    if (!isAuthenticate) return <Redirect href="/sign-in" />
    return <Slot />
}
