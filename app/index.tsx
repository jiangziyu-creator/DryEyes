import { View, Text } from "react-native";

export default function Home() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#F8FAFC",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text
        style={{
          fontSize: 32,
          fontWeight: "700",
        }}
      >
        EyeDry
      </Text>

      <Text
        style={{
          marginTop: 10,
          fontSize: 16,
        }}
      >
        Track treatments. Improve symptoms.
      </Text>
    </View>
  );
}