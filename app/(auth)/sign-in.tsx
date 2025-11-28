import {View, Text, Button} from 'react-native'
import {router} from "expo-router";
import {resolveHref} from "expo-router/build/link/href";

const SignIn = () => {
    return (
        <View>
            <Button title="Sign up" onPress={()=> router.push("/sign-up")} />
        </View>
    )
}
export default SignIn
