import { Text, View, StyleSheet, Button, ImageBackground, Dimensions } from 'react-native';
import { Link } from 'expo-router';

export default function HomeScreen() {
    return (
        <ImageBackground
            source={require('../../assets/forest.png')}
            style={styles.background}
            resizeMode="cover"
        >
            <View style={styles.overlay}>
                <Text style={styles.text}>Stoisz na skraju mrocznego lasu...</Text>
                <Link href="./personal" asChild>
                    <Button title="Wejdź do lasu" color="#4CAF50" />
                </Link>
            </View>
        </ImageBackground>
    );
}

const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
    background: {
        width: width,
        height: height,
        justifyContent: 'center',
        alignItems: 'center',
    },
    overlay: {
        backgroundColor: 'rgba(0, 0, 0, 0.5)', // затемнение для читаемости текста
        padding: 25,
        borderRadius: 12,
        alignItems: 'center',
    },
    text: {
        color: '#fff',
        marginBottom: 25,
        fontSize: 22,
        textAlign: 'center',
        textShadowColor: '#000',
        textShadowOffset: { width: 2, height: 2 },
        textShadowRadius: 4,
    },
});
