import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { WebHomeScreen } from "../screens/web/WebHomeScreen";
import { WebSectionScreen } from "../screens/web/WebSectionScreen";
import { WebStackParamList } from "./types";

const Stack = createNativeStackNavigator<WebStackParamList>();

export function WebNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home" component={WebHomeScreen} />
      <Stack.Screen
        name="Discover"
        children={() => (
          <WebSectionScreen
            active="Discover"
            title="Discover Karnataka"
            description="Explore hyperlocal food, artisans, and hidden gems curated by local contributors."
          />
        )}
      />
      <Stack.Screen
        name="Locations"
        children={() => (
          <WebSectionScreen
            active="Locations"
            title="Locations"
            description="City and neighborhood discovery pages with filters for food, artisans, stays, and hidden spots."
          />
        )}
      />
      <Stack.Screen
        name="Stories"
        children={() => (
          <WebSectionScreen
            active="Stories"
            title="Stories"
            description="Local storytelling format with culture-first narratives, short video highlights, and community notes."
          />
        )}
      />
      <Stack.Screen
        name="Map"
        children={() => (
          <WebSectionScreen
            active="Map"
            title="Interactive Map"
            description="Map-centric browsing experience for web. Marker data is static for now and API-ready."
          />
        )}
      />
      <Stack.Screen
        name="About"
        children={() => (
          <WebSectionScreen
            active="About"
            title="About Incredible Karnataka"
            description="A local-first digital platform to preserve and promote Karnataka's authentic people, places, and stories."
          />
        )}
      />
    </Stack.Navigator>
  );
}

