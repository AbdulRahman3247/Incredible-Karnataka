import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import { StyleSheet, Text, View } from "react-native";
import { WebStackParamList } from "../../navigation/types";
import { colors } from "../../theme/colors";
import { WebLayout } from "./WebLayout";

type Props = {
  active: "Discover" | "Locations" | "Stories" | "Map" | "About";
  title: string;
  description: string;
};

type Nav = NativeStackNavigationProp<WebStackParamList>;

export function WebSectionScreen({ active, title, description }: Props) {
  const navigation = useNavigation<Nav>();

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
    <WebLayout active={active} onNavigate={onNavigate}>
      <View style={styles.container}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
    </WebLayout>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 70,
    paddingTop: 60
  },
  title: {
    fontSize: 66,
    color: colors.text,
    fontFamily: "Georgia",
    fontWeight: "700"
  },
  description: {
    marginTop: 16,
    fontSize: 28,
    lineHeight: 44,
    color: colors.subText,
    maxWidth: 900
  }
});

