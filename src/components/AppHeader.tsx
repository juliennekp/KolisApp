import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { COLORS, SPACING, TYPOGRAPHY } from "../theme";

const AppHeader = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>📦</Text>

      <View>
        <Text style={styles.title}>KOLIS</Text>
        <Text style={styles.subtitle}>
          Suivi intelligent de vos colis
        </Text>
      </View>
    </View>
  );
};

export default AppHeader;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.md,
    backgroundColor: COLORS.white,
  },

  logo: {
    fontSize: 42,
    marginRight: SPACING.md,
  },

  title: {
    color: COLORS.primary,
    ...TYPOGRAPHY.h1,
  },

  subtitle: {
    color: COLORS.textSecondary,
    ...TYPOGRAPHY.caption,
    marginTop: 2,
  },
});