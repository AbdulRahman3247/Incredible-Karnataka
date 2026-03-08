import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";
import { AuthStackParamList } from "../../navigation/types";
import { colors } from "../../theme/colors";

type Props = NativeStackScreenProps<AuthStackParamList, "Signup">;

export function SignupScreen({ navigation }: Props) {
  const { login } = useAuth();
  const { t } = useLanguage();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t("createAccount")}</Text>

      <TextInput style={styles.input} placeholder={t("fullName")} />
      <TextInput style={styles.input} placeholder={t("email")} keyboardType="email-address" />
      <TextInput style={styles.input} placeholder={t("password")} secureTextEntry />

      <Pressable style={styles.cta} onPress={login}>
        <Text style={styles.ctaText}>{t("signup")}</Text>
      </Pressable>

      <Pressable onPress={() => navigation.navigate("Login")}>
        <Text style={styles.link}>
          {t("alreadyHaveAccount")} {t("login")}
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
    color: colors.text,
    marginBottom: 24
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

