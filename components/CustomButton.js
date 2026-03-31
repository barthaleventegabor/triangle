import { StyleSheet, Text, TouchableHighlight, View } from 'react-native'
import React from 'react'

const CustomButton = ({ onPress, title }) => {
  return (
    <TouchableHighlight onPress={onPress} style={styles.button}>
        <Text style={styles.title}>{title}</Text>
    </TouchableHighlight>
  )
}

export default CustomButton

const styles = StyleSheet.create({
    button:{
        backgroundColor: '#16b8f8',
        padding: 10,
        borderRadius: 5,
        alignItems: 'center',
        marginTop: 10,
        boxShadow : '5px 2px 4px rgba(42, 24, 143, 0.91)',
        

    },
    title: {
        color: 'white',
        fontSize: 18,
    }
})