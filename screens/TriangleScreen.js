import { StyleSheet, Text, View } from 'react-native'
import {useState} from 'react'
import Input from '../components/Input';
import CustomButton from '../components/CustomButton';

const TriangleScreen = ({ navigation }) => {
  const [aside, setAside] = useState();
  const [bside, setBside] = useState();
  const [cside, setCside] = useState();
  const [area, setArea] = useState();

  function startCalc(){
    console.log("punci")
  }


  return (
    <View style={styles.container}>
      <Text style={styles.title}>TriangleScreen</Text>
      <Input title="a oldal" onChangeText={aside =>setAside(aside)} value={aside} />
      <Input title="b oldal" onChangeText={bside =>setBside(bside)} value={bside} />
      <Input title="c oldal" onChangeText={cside =>setCside(cside)} value={cside} />
      <CustomButton title={"Számít"} onPress={startCalc} />
      <Input title="terület" value={area} />

      
    </View>
  )
}

export default TriangleScreen

const styles = StyleSheet.create({
  container: {
    margin: 15,
    padding: 15,
    backgroundColor: 'lightblue',
    borderRadius:10,
  },
  title: {
    fontSize: 32,
    color: 'navy',
  }
})




