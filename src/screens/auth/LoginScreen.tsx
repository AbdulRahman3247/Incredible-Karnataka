import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";
import { colors } from "../../theme/colors";
import { AuthStackParamList } from "../../navigation/types";

type Props = NativeStackScreenProps<AuthStackParamList, "Login">;

export function LoginScreen({ navigation }: Props) {
  const { login } = useAuth();
  const { t } = useLanguage();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t("appName")}</Text>
      <Text style={styles.subtitle}>{t("login")}</Text>

      <TextInput style={styles.input} placeholder={t("email")} keyboardType="email-address" />
      <TextInput style={styles.input} placeholder={t("password")} secureTextEntry />

      <Pressable style={styles.cta} onPress={login}>
        <Text style={styles.ctaText}>{t("continue")}</Text>
      </Pressable>

      <Pressable onPress={() => navigation.navigate("Signup")}>
        <Text style={styles.link}>
          {t("dontHaveAccount")} {t("createAccount")}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 20,
    justifyContent: "center"
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: colors.text
  },
  subtitle: {
    marginTop: 6,
    marginBottom: 24,
    fontSize: 20,
    fontWeight: "700",
    color: colors.subText
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    backgroundColor: colors.card,
    padding: 14,
    marginBottom: 12
  },
  cta: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 6
  },
  ctaText: {
    color: colors.text,
    fontWeight: "800",
    fontSize: 16
  },
  link: {
    marginTop: 18,
    textAlign: "center",
    color: colors.subText,
    fontWeight: "700"
  }
});

