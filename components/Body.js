import { StyleSheet, Text, View } from 'react-native';
import AdvancedButton from './AdvancedButton';

function Body() {
    return (
        <View style={styles.body}>
            <Text style={styles.bodyText}>Szarufa</Text>
            <AdvancedButton/>
        </View>
    );
}

const styles = StyleSheet.create({
  body:{
    flex:1,
    width:'100%',
  },
  bodyText:{
    fontSize:'24px',
    textAlign:'center',
    marginTop:20,
  },
});

export default Body;