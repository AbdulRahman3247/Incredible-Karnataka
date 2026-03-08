import { StyleSheet, Text, View } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { useLanguage } from "../../context/LanguageContext";
import { colors } from "../../theme/colors";

export function MapScreen() {
  const { t } = useLanguage();

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 12.9698,
          longitude: 77.5963,
          latitudeDelta: 0.04,
          longitudeDelta: 0.04
        }}
      >
        <Marker coordinate={{ latitude: 12.9698, longitude: 77.5963 }} title="R.T. Nagar" />
      </MapView>
      <View style={styles.legend}>
        <Text style={styles.title}>{t("interactiveMap")}</Text>
        <Text style={styles.subtitle}>R.T. Nagar placeholder locations only</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  map: {
    flex: 1
  },
  legend: {
    position: "absolute",
    left: 16,
    right: 16,
    bottom: 24,
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border
  },
  title: {
    color: colors.text,
    fontWeight: "800",
    fontSize: 18
  },
  subtitle: {
    marginTop: 4,
    color: colors.subText
  }
});

