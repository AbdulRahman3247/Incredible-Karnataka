import { StyleSheet, Text, View } from "react-native";
import { colors } from "../../theme/colors";

export function SavedScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Saved Places</Text>
      <Text style={styles.subtitle}>No saved items yet.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 16,
    paddingTop: 56
  },
  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: "800"
  },
  subtitle: {
    color: colors.subText,
    marginTop: 8
  }
});

