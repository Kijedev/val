import { useFonts } from "expo-font";
import { useRouter } from "expo-router";
import { Image, StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function MemoryScreen() {
    const router = useRouter();

    const [loaded] = useFonts({
        "Floraison": require("@/assets/fonts/Floraison.ttf"),
        "Roboto": require("@/assets/fonts/Roboto.ttf"),
    });

    if (!loaded) return null;

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" />
            {/* 💖 LOTTIE BACKGROUND */}
            {/* <View style={styles.lottieWrapper} pointerEvents="none">
                <LottieView
                    source={require("@/assets/images/Like.json")}
                    autoPlay
                    loop
                    resizeMode="contain"
                    style={[styles.lottie, styles.lottie1]}
                />

                <LottieView
                    source={require("@/assets/images/Like.json")}
                    autoPlay
                    loop
                    resizeMode="contain"
                    style={[styles.lottie, styles.lottie2]}
                />

                <LottieView
                    source={require("@/assets/images/Like.json")}
                    autoPlay
                    loop
                    resizeMode="contain"
                    style={[styles.lottie, styles.lottie3]}
                />

                <LottieView
                    source={require("@/assets/images/Like.json")}
                    autoPlay
                    loop
                    resizeMode="contain"
                    style={[styles.lottie, styles.lottie4]}
                />
            </View> */}
            <View style={{
                marginTop: 80,
                alignItems: "center",
                justifyContent: "center",
            }}>
                <Image
                    source={require("@/assets/images/bunny.gif")}
                    style={{
                        width: 200,
                        height: 200,
                        opacity: 0.85,
                    }}
                />
            </View>



            {/* 🌸 CONTENT */}
            <View style={styles.content}>
                <Text style={styles.title}>Our memories 💫</Text>

                <Text style={styles.subtitle}>
                    From late night talks to endless laughter, every moment with you
                    has been my favourite memory.
                </Text>

                <View style={styles.buttonRow}>
                    <TouchableOpacity
                        style={styles.backButton}
                        activeOpacity={0.85}
                        onPress={() => router.push("/")}
                    >
                        <Text style={styles.backButtonText}>👈</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.button}
                        activeOpacity={0.85}
                        onPress={() => router.push("/Screens/FutureScreen")}
                    >
                        <Text style={styles.buttonText}>Next 💖</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#ffffff",
    },

    lottieWrapper: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: "center",
        alignItems: "center",
        marginTop: -200,
    },

    lottie: {
        position: "absolute",
        width: 200,
        height: 200,
        opacity: 0.85,
    },

    // ↖ far top-left
    lottie1: {
        transform: [
            { translateX: 0 },
            { translateY: -180 },
            { scale: 0.8 },
            { rotate: "-18deg" },
        ],
    },

    // ↖ near top-left (closer to center)
    lottie2: {
        transform: [
            { translateX: 150 },
            { translateY: -90 },
            { scale: 0.9 },
            { rotate: "-10deg" },
        ],
    },

    // ↘ near bottom-right
    lottie3: {
        transform: [
            { translateX: -150 },
            { translateY: 90 },
            { scale: 1 },
            { rotate: "10deg" },
        ],
    },

    // ↘ far bottom-right
    lottie4: {
        transform: [
            { translateX: 50 },
            { translateY: 180 },
            { scale: 1.1 },
            { rotate: "18deg" },
        ],
    },

    /* 🌸 FOREGROUND */
    content: {
        flex: 1,
        alignItems: "center",
        gap: 10,
        position: 'absolute',
        bottom: 0,
        paddingVertical: 60,
        paddingHorizontal: 24,
    },

    title: {
        fontFamily: "Floraison",
        fontSize: 60,
        color: "red",
        textAlign: "center",
        marginTop: 40,
    },

    subtitle: {
        fontFamily: "Roboto",
        fontSize: 18,
        color: "#777",
        textAlign: "center",
        lineHeight: 26,
    },

    button: {
        backgroundColor: "red",
        paddingVertical: 16,
        paddingHorizontal: 48,
        borderRadius: 50,
        marginBottom: 20,
        shadowColor: "#ff6b81",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.35,
        shadowRadius: 12,
        elevation: 6,
    },

    buttonText: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "600",
        letterSpacing: 0.5,
    },

    backButtonText: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "600",
        letterSpacing: 0.5,
    },

    backButton: {
        backgroundColor: "red",
        paddingVertical: 16,
        paddingHorizontal: 16,
        borderRadius: 50,
        shadowColor: "#ff6b81",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.35,
        shadowRadius: 12,
        marginTop: -20,
    },

    buttonRow: {
        flexDirection: "row",
        gap: 16,
        alignItems: "center",
        justifyContent: "center",
        marginTop: 24,
    },
});
