import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { LoginScreen } from "../screens/auth/LoginScreen";
import { SignupScreen } from "../screens/auth/SignupScreen";
import { AuthStackParamList } from "./types";
import { useLanguage } from "../context/LanguageContext";

const Stack = createNativeStackNavigator<AuthStackParamList>();

export function AuthNavigator() {
  const { t } = useLanguage();

  return (
    <Stack.Navigator>
      <Stack.Screen name="Login" component={LoginScreen} options={{ title: t("login") }} />
      <Stack.Screen name="Signup" component={SignupScreen} options={{ title: t("signup") }} />
    </Stack.Navigator>
  );
}

