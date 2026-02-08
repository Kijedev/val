// navigation/StackNavigator.tsx
import FutureScreen from "@/app/Screens/FutureScreen";
import IntroScreen from "@/app/Screens/IntroScreen";
import MemoryScreen from "@/app/Screens/MemoryScreen";
import NoScreen from "@/app/Screens/NoScreen";
import PromiseScreen from "@/app/Screens/PromiseScreen";
import ValentineScreen from "@/app/Screens/ValentineScreen";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

const Stack = createNativeStackNavigator();

export default function StackNavigator() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Intro" component={IntroScreen} />
            <Stack.Screen name="Memory" component={MemoryScreen} />
            <Stack.Screen name="Future" component={FutureScreen} />
            <Stack.Screen name="Promise" component={PromiseScreen} />
            <Stack.Screen name="Valentine" component={ValentineScreen} />
            <Stack.Screen name="No" component={NoScreen} />
        </Stack.Navigator>
    );
}
