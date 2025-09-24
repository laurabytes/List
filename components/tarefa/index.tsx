import { View, Text, Pressable, StyleSheet } from "react-native";
import { Ionicons } from '@expo/vector-icons';

type TarefaItem = {
  text: string;
  done: boolean;
};

type TarefaProps = {
  item: TarefaItem;
  onToggle: () => void;
  onDelete: () => void;
};

export const Tarefa = ({ item, onToggle, onDelete }: TarefaProps) => {
  return (
    <View style={styles.container}>
      <Pressable onPress={onToggle}>
        <Ionicons
          name={item.done ? "checkmark-circle" : "ellipse-outline"}
          size={24}
          color={item.done ? "#a564b9ff" : "#62216bff"}
        />
      </Pressable>

      <Text style={[styles.text, item.done && styles.textDone]}>
        {item.text}
      </Text>

      <Pressable onPress={onDelete}>
        <Ionicons name="trash-outline" size={24} color="#ffffffff" />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f195c3ff',
        padding: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#333333',
        marginBottom: 8,
        gap: 8,
    },
    text: {
        flex: 1,
        color: '#F2F2F2',
        fontSize: 14,
    },
    textDone: {
        textDecorationLine: 'line-through',
        color: '#808080',
    }
});