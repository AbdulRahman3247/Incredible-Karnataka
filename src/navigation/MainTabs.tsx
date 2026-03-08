import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { ExploreScreen } from "../screens/tabs/ExploreScreen";
import { MapScreen } from "../screens/tabs/MapScreen";
import { ProfileScreen } from "../screens/tabs/ProfileScreen";
import { SavedScreen } from "../screens/tabs/SavedScreen";
import { StoriesScreen } from "../screens/tabs/StoriesScreen";
import { useLanguage } from "../context/LanguageContext";
import { colors } from "../theme/colors";
import { TabParamList } from "./types";

const Tab = createBottomTabNavigator<TabParamList>();

export function MainTabs() {
  const { t } = useLanguage();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: "#B2B8C2",
        tabBarStyle: {
          backgroundColor: colors.bottomBar,
          borderTopWidth: 0,
          height: 74,
          paddingBottom: 10
        },
        tabBarIcon: ({ color, size }) => {
          const iconMap: Record<keyof TabParamList, keyof typeof Ionicons.glyphMap> = {
            Explore: "compass-outline",
            Map: "map-outline",
            Stories: "book-outline",
            Saved: "heart-outline",
            Profile: "person-outline"
          };
          return <Ionicons name={iconMap[route.name]} size={size} color={color} />;
        }
      })}
    >
      <Tab.Screen name="Explore" component={ExploreScreen} options={{ title: t("explore") }} />
      <Tab.Screen name="Map" component={MapScreen} options={{ title: t("map") }} />
      <Tab.Screen name="Stories" component={StoriesScreen} options={{ title: t("stories") }} />
      <Tab.Screen name="Saved" component={SavedScreen} options={{ title: t("saved") }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: t("profile") }} />
    </Tab.Navigator>
  );
}
