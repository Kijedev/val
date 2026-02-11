import { useFonts } from "expo-font";
import React, { useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Image,
  PanResponder,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import ConfettiCannon from "react-native-confetti-cannon";

const { width, height } = Dimensions.get("window");

export default function App() {
  const [clickedYes, setClickedYes] = useState(false);
  const [confettiVisible, setConfettiVisible] = useState(false);
  const [hint, setHint] = useState("Drag YES into my heart 💘");
  const [noClicks, setNoClicks] = useState(0);

  const [loaded] = useFonts({
    Floraison: require("@/assets/fonts/Floraison.ttf"),
    Roboto: require("@/assets/fonts/Roboto.ttf"),
  });

  if (!loaded) return null;

  const pan = useRef(new Animated.ValueXY()).current;
  const yesScale = useRef(new Animated.Value(1)).current;

  // 🎯 DROP ZONE
  const dropZone = {
    x: width / 2 - 80,
    y: height - 220,
    width: 160,
    height: 160,
  };

  const isInsideDropZone = (gesture: any) => {
    return (
      gesture.moveX > dropZone.x &&
      gesture.moveX < dropZone.x + dropZone.width &&
      gesture.moveY > dropZone.y &&
      gesture.moveY < dropZone.y + dropZone.height
    );
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderMove: Animated.event(
        [null, { dx: pan.x, dy: pan.y }],
        { useNativeDriver: false }
      ),
      onPanResponderRelease: (_, gesture) => {
        if (isInsideDropZone(gesture)) {
          setClickedYes(true);
          setConfettiVisible(true);
        } else {
          setHint("Drag it into my heart baby 💖");
          Animated.spring(pan, {
            toValue: { x: 0, y: 0 },
            friction: 5,
            useNativeDriver: false,
          }).start();
        }
      },
    })
  ).current;

  // 💔 When NO is clicked
  const handleNoPress = () => {
    const newCount = noClicks + 1;
    setNoClicks(newCount);

    Animated.spring(yesScale, {
      toValue: 1 + newCount * 0.2,
      useNativeDriver: true,
    }).start();

    setHint("Why are you pressing NO? 🥹");
  };

  return (
    <View style={styles.container}>
      {!clickedYes && (
        <>
          <Text style={styles.title}>Will you be my Valentine? 💘</Text>

          {/* 💖 DROP ZONE */}
          <View
            style={[
              styles.dropZone,
              {
                left: dropZone.x,
                top: dropZone.y,
              },
            ]}
          >
            <Image
              source={require("@/assets/images/heart.png")}
              style={{ width: 120, height: 120, opacity: 0.3 }}
            />
          </View>

          {/* 💘 BUTTON ROW */}
          <View style={styles.buttonRow}>
            {/* YES BUTTON */}
            <Animated.View
              {...panResponder.panHandlers}
              style={[
                styles.yesButton,
                {
                  transform: [
                    ...pan.getTranslateTransform(),
                    { scale: yesScale },
                  ],
                },
              ]}
            >
              <Text style={styles.buttonText}>YES 😁</Text>
            </Animated.View>

            {/* NO BUTTON */}
            <TouchableOpacity
              style={styles.noButton}
              activeOpacity={0.8}
              onPress={handleNoPress}
            >
              <Text style={styles.buttonText}>NO 🔪</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.hint}>Hint: {hint}</Text>
        </>
      )}

      {/* 🎉 SUCCESS */}
      {clickedYes && (
        <>
          <Image
            source={require("@/assets/images/heart.png")}
            style={{ width: 260, height: 260 }}
          />
          <Text style={styles.successText}>
            I love you so much baby 💖🥹
          </Text>
        </>
      )}

      {confettiVisible && (
        <ConfettiCannon
          count={200}
          origin={{ x: width / 2, y: 0 }}
          fadeOut
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    alignItems: "center",
    justifyContent: "center",
  },

  title: {
    fontSize: 32,
    fontFamily: "Floraison",
    color: "red",
    marginBottom: 40,
    textAlign: "center",
  },

  buttonRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 20,
    marginTop: 20,
  },

  yesButton: {
    backgroundColor: "red",
    paddingVertical: 18,
    paddingHorizontal: 50,
    borderRadius: 60,
    elevation: 6,
  },

  noButton: {
    backgroundColor: "red",
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 50,
  },

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },

  dropZone: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
  },

  hint: {
    marginTop: 30,
    fontSize: 14,
    color: "#777",
    textAlign: "center",
  },

  successText: {
    fontFamily: "Roboto",
    marginTop: 24,
    fontSize: 22,
    // fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
  },
});
