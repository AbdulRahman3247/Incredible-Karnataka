import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import { Pressable, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { colors } from "../../theme/colors";
import { WebStackParamList } from "../../navigation/types";
import { WebLayout } from "./WebLayout";

type Nav = NativeStackNavigationProp<WebStackParamList>;

export function WebHomeScreen() {
  const navigation = useNavigation<Nav>();
  const { width } = useWindowDimensions();
  const compact = width < 1320;

  const onNavigate = (key: "Discover" | "Locations" | "Stories" | "Map" | "About") => {
    const routeMap: Record<typeof key, keyof WebStackParamList> = {
      Discover: "Discover",
      Locations: "Locations",
      Stories: "Stories",
      Map: "Map",
      About: "About"
    };
    navigation.navigate(routeMap[key]);
  };

  return (
    <WebLayout active="Discover" onNavigate={onNavigate}>
      <View style={styles.container}>
        <View style={styles.left}>
          <Text style={styles.eyebrow}>LOCAL-FIRST DISCOVERY</Text>
          <Text style={[styles.title, compact && styles.titleCompact]}>
            Discover the{"\n"}
            <Text style={styles.titleAccent}>Soul of</Text>
            {"\n"}Karnataka
          </Text>
          <Text style={[styles.kn, compact && styles.knCompact]}>ಕರ್ನಾಟಕವನ್ನು ಅನ್ವೇಷಿಸಿ</Text>
          <Text style={[styles.copy, compact && styles.copyCompact]}>
            A curated guide to Karnataka's hidden places, local food, living culture, and authentic experiences.
          </Text>
          <View style={styles.buttons}>
            <Pressable style={styles.primaryBtn}>
              <Text style={styles.primaryText}>Explore Places</Text>
            </Pressable>
            <Pressable>
              <Text style={styles.linkText}>Read Local Stories</Text>
            </Pressable>
          </View>
        </View>

        <View style={[styles.grid, compact && styles.gridCompact]}>
          <View style={[styles.card, compact ? styles.tallCardCompact : styles.tallCard, styles.hampi]}>
            <Text style={styles.cardLabel}>HAMPI</Text>
          </View>
          <View style={styles.rightCol}>
            <View style={[styles.card, compact ? styles.smallCardCompact : styles.smallCard, styles.coorg]}>
              <Text style={styles.cardLabel}>COORG</Text>
            </View>
            <View style={[styles.card, compact ? styles.smallCardCompact : styles.smallCard, styles.gokarna]}>
              <Text style={styles.cardLabel}>GOKARNA</Text>
            </View>
          </View>
          <View style={[styles.card, compact ? styles.wideCardCompact : styles.wideCard, styles.mysuru]}>
            <Text style={styles.cardLabel}>MYSURU</Text>
          </View>
        </View>
      </View>
    </WebLayout>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 70,
    paddingTop: 52,
    paddingBottom: 60,
    flexDirection: "row",
    gap: 36
  },
  left: {
    flex: 1.2
  },
  eyebrow: {
    color: colors.primary,
    letterSpacing: 3,
    fontWeight: "800",
    marginBottom: 24
  },
  title: {
    color: colors.text,
    fontSize: 72,
    lineHeight: 72,
    fontFamily: "Georgia",
    fontWeight: "700"
  },
  titleCompact: {
    fontSize: 56,
    lineHeight: 56
  },
  titleAccent: {
    color: colors.primary,
    fontStyle: "italic"
  },
  kn: {
    marginTop: 16,
    color: "#8E765A",
    fontSize: 34,
    fontWeight: "700"
  },
  knCompact: {
    fontSize: 24
  },
  copy: {
    marginTop: 24,
    color: "#5F4A37",
    fontSize: 26,
    lineHeight: 38,
    maxWidth: 660
  },
  copyCompact: {
    fontSize: 20,
    lineHeight: 30,
    maxWidth: 540
  },
  buttons: {
    marginTop: 28,
    flexDirection: "row",
    alignItems: "center",
    gap: 24
  },
  primaryBtn: {
    backgroundColor: colors.bottomBar,
    borderRadius: 14,
    paddingHorizontal: 28,
    paddingVertical: 18
  },
  primaryText: {
    color: "#FFF8EC",
    fontWeight: "800",
    fontSize: 24
  },
  linkText: {
    color: "#5F4A37",
    fontWeight: "700",
    fontSize: 24
  },
  grid: {
    flex: 0.95,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
    alignContent: "flex-start"
  },
  gridCompact: {
    flex: 0.78
  },
  rightCol: {
    gap: 16
  },
  card: {
    borderRadius: 22,
    justifyContent: "flex-end",
    padding: 18
  },
  tallCard: {
    width: 270,
    height: 540
  },
  tallCardCompact: {
    width: 220,
    height: 440
  },
  smallCard: {
    width: 270,
    height: 262
  },
  smallCardCompact: {
    width: 220,
    height: 212
  },
  wideCard: {
    width: 556,
    height: 220
  },
  wideCardCompact: {
    width: 456,
    height: 180
  },
  hampi: {
    backgroundColor: "#7A3D15"
  },
  coorg: {
    backgroundColor: "#1D6E2E"
  },
  gokarna: {
    backgroundColor: "#2F7DB7"
  },
  mysuru: {
    backgroundColor: "#91315C"
  },
  cardLabel: {
    color: "#F8F3EA",
    fontSize: 24,
    fontWeight: "800"
  }
});
