import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import { Parcel } from "../models/Parcel";
import StatusBadge from "./StatusBadge";
import {
  COLORS,
  SPACING,
  RADIUS,
  TYPOGRAPHY,
} from "../theme";

type Props = {
  parcel: Parcel;
  onPress: () => void;
};

export default function ParcelCard({
  parcel,
  onPress,
}: Props) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={styles.card}
    >
      <View style={styles.header}>
        <Text style={styles.id}>📦 {parcel.id}</Text>

        <StatusBadge status={parcel.statut} />
      </View>

      <View style={styles.info}>
        <Text style={styles.label}>👤 Destinataire</Text>
        <Text style={styles.value}>
          {parcel.destinataire}
        </Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.label}>📍 Ville</Text>
        <Text style={styles.value}>
          {parcel.ville}
        </Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.label}>
          🕒 Dernière mise à jour
        </Text>

        <Text style={styles.value}>
          {parcel.maj_le
            ? new Date(parcel.maj_le).toLocaleDateString()
            : "Non disponible"}
        </Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.detail}>
          Voir les détails →
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,

    marginHorizontal: SPACING.md,

    marginBottom: SPACING.md,

    borderRadius: RADIUS.lg,

    padding: SPACING.md,

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 3,
    },

    shadowOpacity: 0.1,

    shadowRadius: 6,

    elevation: 3,
  },

  header: {
    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "center",

    marginBottom: SPACING.md,
  },

  id: {
    ...TYPOGRAPHY.h3,

    color: COLORS.primary,
  },

  info: {
    marginBottom: SPACING.sm,
  },

  label: {
    color: COLORS.textSecondary,

    fontSize: 13,
  },

  value: {
    marginTop: 2,

    color: COLORS.text,

    fontSize: 16,

    fontWeight: "600",
  },

  footer: {
    marginTop: SPACING.md,

    borderTopWidth: 1,

    borderColor: COLORS.border,

    paddingTop: SPACING.sm,
  },

  detail: {
    color: COLORS.primary,

    fontWeight: "700",
  },
});