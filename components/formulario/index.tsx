import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { Ionicons } from '@expo/vector-icons';

type FormularioProps = {
  tarefa: string;
  setTarefa: (text: string) => void;
  adicionarTarefa: () => void;
};

export const Formulario = ({ tarefa, setTarefa, adicionarTarefa }: FormularioProps) => {
  return (
    <View style={styles.form}>
      <TextInput
        style={styles.input}
        placeholder="adicione uma nova tarefa!!!!"
        placeholderTextColor="#808080"
        value={tarefa}
        onChangeText={setTarefa}
      />
      <Pressable style={styles.button} onPress={adicionarTarefa}>
        <Ionicons name="add-circle-outline" size={24} color="#F2F2F2" />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
    form: {
        flexDirection: 'row',
        gap: 4,
        marginTop: 40,
        marginBottom: 32,
    },
    input: {
        flex: 1,
        backgroundColor: '#262626',
        color: '#F2F2F2',
        padding: 16,
        borderRadius: 6,
        borderWidth: 1,
        borderColor: '#0D0D0D',
    },
    button: {
        backgroundColor: '#2f225eff',
        padding: 18,
        borderRadius: 6,
        justifyContent: 'center',
        alignItems: 'center',
    },
});