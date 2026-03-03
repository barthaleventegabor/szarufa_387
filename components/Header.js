import { StyleSheet, Text, View } from 'react-native';

function Header() {
    return (
        <View style={styles.header}>
            <Text style={styles.headerText}>Szarufa</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        backgroundColor: '#238ba9',
        padding: 10,
        width: '100%',
    },
    headerText: {
        color: 'white',
        fontSize: 34,
        textAlign: 'center',
        fontWeight: 'bold',
    },
});

export default Header;