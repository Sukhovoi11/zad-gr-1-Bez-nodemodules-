import React, { useEffect, useRef } from 'react';
import { View, Text, Button, StyleSheet, Animated, ImageBackground, Dimensions } from 'react-native';
import { Link } from 'expo-router';

export default function LoseScreen() {
    const shake = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(shake, { toValue: 10, duration: 100, useNativeDriver: true }),
                Animated.timing(shake, { toValue: -10, duration: 100, useNativeDriver: true }),
                Animated.timing(shake, { toValue: 0, duration: 100, useNativeDriver: true }),
            ])
        ).start();
    }, []);

    const shakeStyle = {
        transform: [{ translateX: shake }],
    };

    return (
        <ImageBackground
            source={require('../../assets/lose.png')}
            style={styles.background}
            resizeMode="cover"
        >
            <View style={styles.overlay}>
                <Animated.Text style={[styles.text, shakeStyle]}>
                    💀 Przegrałeś... Spróbuj ponownie!
                </Animated.Text>

                <Link href="./index" asChild>
                    <Button title="Powrót do początku" color="#ff4444" />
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
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        padding: 30,
        borderRadius: 15,
        alignItems: 'center',
    },
    text: {
        color: '#ff4444',
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 30,
        textAlign: 'center',
        textShadowColor: '#000',
        textShadowOffset: { width: 2, height: 2 },
        textShadowRadius: 6,
    },
});
