// screens/IntroScreen.tsx
import { Image, Text, TouchableOpacity, View, StyleSheet } from "react-native";

export default function IntroScreen({ navigation }: { navigation: any }) {
    return (
        <View>
            {/* <Image
                source={require("@/assets/images/love1.png")}

            /> */}

            <Text>Hey my love 💕</Text>
            <Text>
                From the moment we met, my world changed forever.
            </Text>

            <TouchableOpacity

                onPress={() => navigation.navigate("Memory")}
            >
                <Text>Next 💖</Text>
            </TouchableOpacity>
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
});
