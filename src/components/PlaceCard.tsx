import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Place } from "../types/place";
import { colors } from "../theme/colors";

type Props = {
  place: Place;
  onPress: () => void;
};

export function PlaceCard({ place, onPress }: Props) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Image source={{ uri: place.image }} style={styles.image} />
      <Text style={styles.name} numberOfLines={1}>
        {place.name}
      </Text>
      <Text style={styles.subtitle} numberOfLines={1}>
        {place.subtitle}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 188,
    marginRight: 12
  },
  image: {
    width: "100%",
    height: 132,
    borderRadius: 18
  },
  name: {
    marginTop: 8,
    color: colors.text,
    fontSize: 18,
    fontWeight: "700"
  },
  subtitle: {
    marginTop: 2,
    color: colors.subText,
    fontSize: 14
  }
});

