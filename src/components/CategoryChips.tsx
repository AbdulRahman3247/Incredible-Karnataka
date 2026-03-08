import { Pressable, StyleSheet, Text, View } from "react-native";
import { PlaceCategory } from "../types/place";
import { colors } from "../theme/colors";

type Chip = {
  label: string;
  value: PlaceCategory;
};

type Props = {
  chips: Chip[];
  selected: PlaceCategory;
  onSelect: (value: PlaceCategory) => void;
};

export function CategoryChips({ chips, selected, onSelect }: Props) {
  return (
    <View style={styles.row}>
      {chips.map((chip) => {
        const active = chip.value === selected;
        return (
          <Pressable
            key={chip.value}
            style={[styles.chip, active && styles.active]}
            onPress={() => onSelect(chip.value)}
          >
            <Text style={[styles.label, active && styles.activeLabel]}>{chip.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: 10,
    marginTop: 10
  },
  chip: {
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 14,
    backgroundColor: "#F3F4F6"
  },
  active: {
    backgroundColor: colors.primary
  },
  label: {
    color: colors.subText,
    fontWeight: "700"
  },
  activeLabel: {
    color: colors.text
  }
});

