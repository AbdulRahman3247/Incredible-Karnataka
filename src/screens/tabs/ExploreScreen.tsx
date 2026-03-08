import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useMemo, useState } from "react";
import { FlatList, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { CategoryChips } from "../../components/CategoryChips";
import { HiddenGemCard } from "../../components/HiddenGemCard";
import { PlaceCard } from "../../components/PlaceCard";
import { SectionHeader } from "../../components/SectionHeader";
import { useLanguage } from "../../context/LanguageContext";
import { places } from "../../data/mockPlaces";
import { RootStackParamList } from "../../navigation/types";
import { colors } from "../../theme/colors";
import { PlaceCategory } from "../../types/place";
import { useNavigation } from "@react-navigation/native";

type NavProps = NativeStackScreenProps<RootStackParamList>["navigation"];

export function ExploreScreen() {
  const navigation = useNavigation<NavProps>();
  const { language, setLanguage, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<PlaceCategory>("food");

  const filtered = useMemo(() => places.filter((item) => item.category === selectedCategory), [selectedCategory]);
  const hidden = useMemo(() => places.filter((item) => item.category === "hidden"), []);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.heading}>{t("exploringArea")}</Text>
        <Pressable
          style={styles.langToggle}
          onPress={() => setLanguage(language === "en" ? "kn" : "en")}
        >
          <Text style={styles.langText}>{language === "en" ? "EN" : "ಕನ್ನಡ"}</Text>
        </Pressable>
      </View>

      <CategoryChips
        chips={[
          { label: t("food"), value: "food" },
          { label: t("artisans"), value: "artisan" },
          { label: t("hiddenGems"), value: "hidden" }
        ]}
        selected={selectedCategory}
        onSelect={setSelectedCategory}
      />

      <SectionHeader title={t("authenticFood")} action={t("viewAll")} />
      <FlatList
        horizontal
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PlaceCard onPress={() => navigation.navigate("PlaceDetail", { placeId: item.id })} place={item} />
        )}
        showsHorizontalScrollIndicator={false}
      />

      <SectionHeader title={t("localArtisans")} action={t("viewAll")} />
      <FlatList
        horizontal
        data={places.filter((item) => item.category === "artisan")}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PlaceCard onPress={() => navigation.navigate("PlaceDetail", { placeId: item.id })} place={item} />
        )}
        showsHorizontalScrollIndicator={false}
      />

      <SectionHeader title={t("hiddenGems")} action={t("viewAll")} />
      {hidden.map((place) => (
        <HiddenGemCard
          key={place.id}
          place={place}
          onPress={() => navigation.navigate("PlaceDetail", { placeId: place.id })}
        />
      ))}

      <View style={styles.mapCard}>
        <Text style={styles.mapTitle}>{t("interactiveMap")}</Text>
        <Text style={styles.mapSubtitle}>{t("discoverSpots")}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 16
  },
  header: {
    marginTop: 56,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  heading: {
    flex: 1,
    color: colors.text,
    fontSize: 28,
    fontWeight: "800"
  },
  langToggle: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 14
  },
  langText: {
    fontWeight: "700",
    color: colors.text
  },
  mapCard: {
    backgroundColor: "#F8F3DE",
    borderRadius: 18,
    padding: 18,
    marginBottom: 24
  },
  mapTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: colors.text
  },
  mapSubtitle: {
    marginTop: 4,
    color: colors.subText
  }
});

