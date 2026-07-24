import React from "react";
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
} from "react-native";

import {
  COLORS,
  SPACING,
  RADIUS,
} from "../theme";

const filters = [
  "Tous",
  "en_transit",
  "livre",
  "incident",
];

type Props = {
  selected: string;
  onSelect: (value: string) => void;
};

export default function FilterBar({
  selected,
  onSelect,
}: Props) {
  return (
    <View style={styles.container}>
      {filters.map((filter) => {
        const active = selected === filter;

        return (
          <TouchableOpacity
            key={filter}
            onPress={() => onSelect(filter)}
            style={[
              styles.button,
              active && styles.active,
            ]}
          >
            <Text
              style={[
                styles.text,
                active && styles.activeText,
              ]}
            >
              {filter.replace("_", " ")}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",

    paddingHorizontal: SPACING.md,

    marginBottom: SPACING.md,

    flexWrap: "wrap",
  },

  button: {
    backgroundColor: COLORS.white,

    borderWidth: 1,

    borderColor: COLORS.border,

    borderRadius: RADIUS.lg,

    paddingHorizontal: 18,

    paddingVertical: 10,

    marginRight: 8,

    marginBottom: 8,
  },

  active: {
    backgroundColor: COLORS.primary,
  },

  text: {
    color: COLORS.text,
  },

  activeText: {
    color: COLORS.white,

    fontWeight: "700",
  },
});