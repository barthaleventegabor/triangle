import { StyleSheet, Text, View } from 'react-native'
import { TextInput } from 'react-native-web'

const Input = ({ title, onChangeText, value }) => {
  return (
    <View style={styles.container}>
        <Text style={styles.title}>{title}</Text>
        <TextInput
            style={styles.input}
            title={title}
            onChangeText={onChangeText}
            value={value}
        />
    </View>
  )
}

export default Input

const styles = StyleSheet.create({
  title:{
      fontSize: 24,
      color: 'navy',
  },
    container: {

    },
    input: {
      borderColor: 'blue',
      borderWidth: 1,
      borderRadius: 3,
      backgroundColor: 'white',

    }
    
})