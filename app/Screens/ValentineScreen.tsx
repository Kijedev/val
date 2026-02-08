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

  const pan = useRef(new Animated.ValueXY()).current;

  // 🎯 DROP ZONE (center-bottom)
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
          setHint("Oops 😭 drag it into my heart 💖");
          Animated.spring(pan, {
            toValue: { x: 0, y: 0 },
            friction: 5,
            useNativeDriver: false,
          }).start();
        }
      },
    })
  ).current;

  return (
    <View style={styles.container}>
      {!clickedYes && (
        <>
          <Text style={styles.title}>Will you be my Valentine? 💘</Text>
          <Text style={styles.hint}>{hint}</Text>

          {/* ❤️ DROP ZONE */}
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

          {/* 💖 DRAGGABLE YES */}
          <Animated.View
            {...panResponder.panHandlers}
            style={[
              styles.yesButton,
              {
                transform: pan.getTranslateTransform(),
              },
            ]}
          >
            <Text style={styles.buttonText}>YES 💖</Text>
          </Animated.View>

          {/* 💔 NO (USELESS 😈) */}
          <TouchableOpacity style={styles.noButton} activeOpacity={0.8}>
            <Text style={styles.buttonText}>No 💔</Text>
          </TouchableOpacity>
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
            You’re officially my Valentine 💖🥹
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
    backgroundColor: "#fff0f3",
    alignItems: "center",
    justifyContent: "center",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#ff4d6d",
    marginBottom: 8,
  },

  hint: {
    fontSize: 16,
    color: "#555",
    marginBottom: 30,
  },

  yesButton: {
    backgroundColor: "red",
    paddingVertical: 18,
    paddingHorizontal: 50,
    borderRadius: 60,
    elevation: 6,
  },

  noButton: {
    marginTop: 30,
    backgroundColor: "#f4a261",
    paddingVertical: 14,
    paddingHorizontal: 36,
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

  successText: {
    marginTop: 24,
    fontSize: 22,
    fontWeight: "bold",
    color: "#ff2e63",
    textAlign: "center",
  },
});
