import { StyleSheet, Text, View } from "react-native";
import { useLanguage } from "../../context/LanguageContext";
import { colors } from "../../theme/colors";

export function MapScreen() {
  const { t } = useLanguage();

  return (
    <View style={styles.container}>
      <View style={styles.placeholder}>
        <Text style={styles.title}>{t("interactiveMap")}</Text>
        <Text style={styles.subtitle}>
          Web preview uses a placeholder. Embedded map is available on Android/iOS builds.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
    paddingTop: 56
  },
  placeholder: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16
  },
  title: {
    color: colors.text,
    fontWeight: "800",
    fontSize: 22
  },
  subtitle: {
    marginTop: 8,
    color: colors.subText,
    fontSize: 15,
    lineHeight: 22
  }
});

