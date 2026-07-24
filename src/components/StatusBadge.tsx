import React from "react";
import { Text, StyleSheet } from "react-native";
import { COLORS } from "../theme";

type Props = {
  status: string;
};

export default function StatusBadge({ status }: Props) {
  let color = COLORS.primary;
  let icon = "📦";
  let label = status;

  switch (status) {
    case "en_transit":
      color = COLORS.warning;
      icon = "🚚";
      label = "En transit";
      break;

    case "livre":
      color = COLORS.success;
      icon = "✅";
      label = "Livré";
      break;

    case "incident":
      color = COLORS.danger;
      icon = "⚠";
      label = "Incident";
      break;

    case "en_livraison":
      color = COLORS.primary;
      icon = "🚛";
      label = "En livraison";
      break;

    default:
      icon = "📦";
      label = "Enregistré";
  }

  return (
    <Text style={[styles.badge, { backgroundColor: color }]}>
      {icon} {label}
    </Text>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: "flex-start",
    color: "white",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    fontWeight: "700",
  },
});