import { RouteProp, useRoute } from "@react-navigation/native";
import { ResizeMode, Video } from "expo-av";
import { ScrollView, StyleSheet, Text, View, Pressable } from "react-native";
import { useLanguage } from "../context/LanguageContext";
import { places, storyVideoUrl } from "../data/mockPlaces";
import { RootStackParamList } from "../navigation/types";
import { colors } from "../theme/colors";

type DetailRoute = RouteProp<RootStackParamList, "PlaceDetail">;

export function PlaceDetailScreen() {
  const { t } = useLanguage();
  const route = useRoute<DetailRoute>();
  const place = places.find((item) => item.id === route.params.placeId) ?? places[0];

  return (
    <ScrollView style={styles.container}>
      <Video
        source={{ uri: storyVideoUrl }}
        style={styles.video}
        useNativeControls
        resizeMode={ResizeMode.COVER}
        isLooping
      />

      <View style={styles.body}>
        <Text style={styles.meta}>{place.area}</Text>
        <Text style={styles.title}>{place.name}</Text>
        <Text style={styles.description}>
          This is a static frontend story page. Backend URL is already wired using a placeholder video link and can be replaced directly from API response later.
        </Text>

        <View style={styles.actions}>
          <Pressable style={styles.visitButton}>
            <Text style={styles.visitText}>{t("visitNow")}</Text>
          </Pressable>
          <Pressable style={styles.supportButton}>
            <Text style={styles.supportText}>{t("supportLocal")}</Text>
          </Pressable>
        </View>

        <Text style={styles.sectionTitle}>{t("behindScenes")}</Text>
        <View style={styles.placeholderRow}>
          <View style={styles.placeholderCard} />
          <View style={styles.placeholderCard} />
          <View style={styles.placeholderCard} />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background
  },
  video: {
    width: "100%",
    height: 240,
    backgroundColor: "#111"
  },
  body: {
    padding: 16
  },
  meta: {
    color: colors.primary,
    fontWeight: "800"
  },
  title: {
    marginTop: 8,
    fontSize: 34,
    fontWeight: "800",
    color: colors.text
  },
  description: {
    marginTop: 10,
    fontSize: 16,
    lineHeight: 23,
    color: colors.subText
  },
  actions: {
    marginTop: 16,
    flexDirection: "row",
    gap: 10
  },
  visitButton: {
    backgroundColor: colors.primary,
    borderRadius: 999,
    paddingVertical: 12,
    paddingHorizontal: 18
  },
  visitText: {
    color: colors.text,
    fontWeight: "800"
  },
  supportButton: {
    backgroundColor: "#E5E7EB",
    borderRadius: 999,
    paddingVertical: 12,
    paddingHorizontal: 18
  },
  supportText: {
    color: colors.text,
    fontWeight: "700"
  },
  sectionTitle: {
    marginTop: 24,
    fontSize: 24,
    fontWeight: "800",
    color: colors.text
  },
  placeholderRow: {
    marginTop: 12,
    flexDirection: "row",
    gap: 10
  },
  placeholderCard: {
    width: 110,
    height: 84,
    borderRadius: 12,
    backgroundColor: "#E7E9EE"
  }
});

