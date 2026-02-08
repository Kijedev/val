// app/Screens/PromiseScreen.tsx
import { useRouter } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function NoScreen() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            {/* <Image
                source={require("@/assets/images/heart.png")}
                style={styles.image}
            /> */}
            <Text style={{fontSize: 100}}>🌚</Text>

            <View style={styles.textContainer}>
                <Text style={styles.title}>Shey you dey wyn me ni?</Text>
            </View>

            <View style={styles.buttonRow}>
                <TouchableOpacity
                    style={styles.backButton}
                    activeOpacity={0.85}
                    onPress={() => router.push("/Screens/ValentineScreen")}
                >
                    <Text style={styles.backButtonText}>👈</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.button}
                    activeOpacity={0.85}
                    onPress={() => router.push("/Screens/ValentineScreen")}
                >
                    <Text style={styles.buttonText}>One More 💖</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#ffdde1",
        alignItems: "center",
        justifyContent: "space-between",
        paddingVertical: 60,
        paddingHorizontal: 24,
    },

    image: {
        width: 280,
        height: 280,
        resizeMode: "contain",
        marginTop: 20,
    },

    textContainer: {
        alignItems: "center",
        paddingHorizontal: 10,
    },

    title: {
        fontSize: 32,
        fontWeight: "bold",
        color: "#ff3e6c",
        textAlign: "center",
        marginBottom: 16,
    },

    subtitle: {
        fontSize: 18,
        color: "#444",
        textAlign: "center",
        lineHeight: 26,
    },

    button: {
        backgroundColor: "#ff6b81",
        paddingVertical: 16,
        paddingHorizontal: 48,
        borderRadius: 50,
        shadowColor: "#ff6b81",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.35,
        shadowRadius: 12,
    },

    buttonText: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "600",
        letterSpacing: 0.5,
    },

    backButton: {
        backgroundColor: "#ff6b81",
        paddingVertical: 16,
        paddingHorizontal: 16,
        borderRadius: 50,
        shadowColor: "#ff6b81",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.35,
        shadowRadius: 12,
    },

    backButtonText: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "600",
        letterSpacing: 0.5,
    },

    buttonRow: {
        flexDirection: "row",
        gap: 16,
        alignItems: "center",
        justifyContent: "center",
        marginTop: 24,
    },
});
