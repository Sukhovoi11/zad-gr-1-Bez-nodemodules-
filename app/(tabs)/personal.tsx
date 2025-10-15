import { Text, View, StyleSheet, Button, Image, ImageBackground, Dimensions } from 'react-native';
import { Link } from 'expo-router';

export default function ForestScreen() {
    return (
        <ImageBackground
            source={require('../../assets/forest1.png')}
            style={styles.background}
            resizeMode="cover"
        >
            <View style={styles.overlay}>
                <Text style={styles.text}>Wchodzisz do lasu... Nagle widzisz potwora!</Text>

                <Image
                    source={require('../../assets/enemy.png')}
                    style={styles.enemy}
                />

                <Link href="./fight" asChild>
                    <Button title="Walcz!" color="#d32f2f" />
                </Link>

                <Link href="./lose" asChild>
                    <Button title="Uciekaj!" color="#757575" />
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
        backgroundColor: 'rgba(0, 0, 0, 0.5)', // полупрозрачный слой для читаемости текста
        padding: 20,
        borderRadius: 15,
        alignItems: 'center',
    },
    text: {
        color: '#fff',
        fontSize: 20,
        textAlign: 'center',
        marginBottom: 20,
        textShadowColor: '#000',
        textShadowOffset: { width: 2, height: 2 },
        textShadowRadius: 4,
    },
    enemy: {
        width: 200,
        height: 200,
        marginVertical: 20,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: '#fff',
    },
});
