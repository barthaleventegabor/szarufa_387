import { StyleSheet, TouchableHighlight, Text } from 'react-native';

function AdvancedButton() {
    function onPressButton() {
        
    }
    return (
        <TouchableHighlight style={styles.button} onPress={onPressButton}>
            <Text style={styles.buttonText}>Számít</Text>
        </TouchableHighlight>
    );
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: 'lightblue',
        padding: 10,
        borderRadius: 3,
        alignItems: 'center',
        marginTop: 10,
    },
    buttonText: {
        color: 'white',
        fontSize: 24,
        paddingLeft: 10,
        paddingRight: 10,
    },
});

export default AdvancedButton;