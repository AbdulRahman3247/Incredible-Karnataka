import { FlatList, Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { places } from "../../data/mockPlaces";
import { RootStackParamList } from "../../navigation/types";
import { colors } from "../../theme/colors";

type NavProps = NativeStackScreenProps<RootStackParamList>["navigation"];

export function StoriesScreen() {
  const navigation = useNavigation<NavProps>();
  const artisanStories = places.filter((item) => item.category === "artisan");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Local Stories</Text>
      <FlatList
        data={artisanStories}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable style={styles.card} onPress={() => navigation.navigate("PlaceDetail", { placeId: item.id })}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={styles.body}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.subtitle} numberOfLines={2}>
                {item.subtitle}
              </Text>
            </View>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: 56,
    paddingHorizontal: 16
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: colors.text,
    marginBottom: 14
  },
  card: {
    flexDirection: "row",
    backgroundColor: colors.card,
    borderRadius: 14,
    marginBottom: 12,
    overflow: "hidden"
  },
  image: {
    width: 118,
    height: 100
  },
  body: {
    flex: 1,
    padding: 12
  },
  name: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "700"
  },
  subtitle: {
    color: colors.subText,
    marginTop: 4
  }
});

