import { ImageBackground, Pressable, StyleSheet, Text, View } from "react-native";
import { Place } from "../types/place";
import { colors } from "../theme/colors";

type Props = {
  place: Place;
  onPress: () => void;
};

export function HiddenGemCard({ place, onPress }: Props) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <ImageBackground source={{ uri: place.image }} style={styles.image} imageStyle={styles.imageRadius}>
        <View style={styles.overlay} />
        <View style={styles.textWrap}>
          <Text style={styles.name}>{place.name}</Text>
          <Text style={styles.subtitle}>{place.subtitle}</Text>
        </View>
      </ImageBackground>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    marginBottom: 12
  },
  image: {
    width: "100%",
    height: 170,
    justifyContent: "flex-end"
  },
  imageRadius: {
    borderRadius: 18
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.20)",
    borderRadius: 18
  },
  textWrap: {
    padding: 14
  },
  name: {
    color: colors.card,
    fontSize: 22,
    fontWeight: "800"
  },
  subtitle: {
    marginTop: 2,
    color: "#E5E7EB",
    fontSize: 15
  }
});

