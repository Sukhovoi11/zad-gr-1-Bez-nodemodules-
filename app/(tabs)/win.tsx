import React, { useEffect, useRef } from 'react';
import { View, Text, Button, StyleSheet, Animated, ImageBackground, Dimensions } from 'react-native';
import { Link } from 'expo-router';

export default function WinScreen() {
    const scale = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(scale, { toValue: 1.2, duration: 700, useNativeDriver: true }),
                Animated.timing(scale, { toValue: 1, duration: 700, useNativeDriver: true }),
            ])
        ).start();
    }, []);

    const animatedStyle = { transform: [{ scale }] };

    return (
        <ImageBackground
            source={require('../../assets/win.png')}
            style={styles.background}
            resizeMode="cover"
        >
            <View style={styles.overlay}>
                <Animated.Text style={[styles.text, animatedStyle]}>
                    🏆 Gratulacje! Wygrałeś walkę!
                </Animated.Text>

                <Link href="./index" asChild>
                    <Button title="Zagraj ponownie" color="#FFD700" />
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
        color: '#FFD700',
        fontSize: 26,
        fontWeight: 'bold',
        marginBottom: 30,
        textAlign: 'center',
        textShadowColor: '#000',
        textShadowOffset: { width: 3, height: 3 },
        textShadowRadius: 8,
    },
});
