import { ReactNode } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { colors } from "../../theme/colors";

type NavKey = "Discover" | "Locations" | "Stories" | "Map" | "About";

type Props = {
  active: NavKey;
  onNavigate: (key: NavKey) => void;
  children: ReactNode;
};

export function WebLayout({ active, onNavigate, children }: Props) {
  const navItems: NavKey[] = ["Discover", "Locations", "Stories", "Map", "About"];

  return (
    <View style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.brand}>
          Incredible <Text style={styles.brandAccent}>Karnataka</Text>
        </Text>
        <View style={styles.nav}>
          {navItems.map((item) => (
            <Pressable key={item} onPress={() => onNavigate(item)}>
              <Text style={[styles.navText, active === item && styles.navActive]}>{item}</Text>
            </Pressable>
          ))}
        </View>
        <Pressable style={styles.cta}>
          <Text style={styles.ctaText}>Contribute a Story</Text>
        </Pressable>
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>{children}</ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: colors.background
  },
  header: {
    height: 90,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: "#F8F1E6",
    paddingHorizontal: 46,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  brand: {
    color: colors.text,
    fontSize: 28,
    fontFamily: "Georgia",
    fontWeight: "700"
  },
  brandAccent: {
    color: colors.primary
  },
  nav: {
    flexDirection: "row",
    gap: 30
  },
  navText: {
    color: "#6D5843",
    fontSize: 18,
    fontWeight: "700"
  },
  navActive: {
    color: colors.text
  },
  cta: {
    backgroundColor: colors.primary,
    borderRadius: 999,
    paddingVertical: 14,
    paddingHorizontal: 26
  },
  ctaText: {
    color: "#FFF8ED",
    fontSize: 18,
    fontWeight: "800"
  }
});
