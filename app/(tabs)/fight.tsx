import React, { useState, useRef } from 'react';
import { View, Text, Button, StyleSheet, Animated, ImageBackground, Dimensions } from 'react-native';
import { Link } from 'expo-router';

export default function FightScreen() {
    const [result, setResult] = useState('');
    const [rolling, setRolling] = useState(false);
    const rotation = useRef(new Animated.Value(0)).current;

    const rollDice = () => {
        setRolling(true);
        setResult('');

        // Запуск анимации вращения
        Animated.sequence([
            Animated.timing(rotation, {
                toValue: 1,
                duration: 600,
                useNativeDriver: true,
            }),
            Animated.timing(rotation, {
                toValue: 0,
                duration: 600,
                useNativeDriver: true,
            }),
        ]).start(() => {
            // После анимации — вычисляем результат
            const player = Math.ceil(Math.random() * 6);
            const enemy = Math.ceil(Math.random() * 6);
            if (player > enemy) setResult(`🎯 Wygrałeś! (${player} vs ${enemy})`);
            else if (player < enemy) setResult(`💀 Przegrałeś! (${player} vs ${enemy})`);
            else setResult(`🤝 Remis! (${player} vs ${enemy})`);
            setRolling(false);
        });
    };


    const rotate = rotation.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });

    return (
        <ImageBackground
            source={require('../../assets/forestfight.png')}
            style={styles.background}
            resizeMode="cover"
        >
            <View style={styles.overlay}>
                <Text style={styles.title}>Rzuć kością, aby walczyć!</Text>

                <Animated.View style={[styles.dice, { transform: [{ rotate }] }]}>
                    <Text style={styles.diceText}>🎲</Text>
                </Animated.View>

                <Button title={rolling ? "Rzucanie..." : "Rzuć"} onPress={rollDice} color="#ff9800" disabled={rolling} />

                <Text style={styles.result}>{result}</Text>

                {result.includes('Wygrałeś') && (
                    <Link href="./win" asChild>
                        <Button title="Dalej" color="#4CAF50" />
                    </Link>
                )}

                {result.includes('Przegrałeś') && (
                    <Link href="./lose" asChild>
                        <Button title="Spróbuj ponownie" color="#f44336" />
                    </Link>
                )}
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
        padding: 25,
        borderRadius: 15,
        alignItems: 'center',
    },
    title: {
        color: '#fff',
        fontSize: 22,
        marginBottom: 25,
        textAlign: 'center',
        textShadowColor: '#000',
        textShadowOffset: { width: 2, height: 2 },
        textShadowRadius: 4,
    },
    dice: {
        width: 100,
        height: 100,
        marginVertical: 20,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#333',
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#fff',
    },
    diceText: {
        fontSize: 50,
    },
    result: {
        color: '#fff',
        fontSize: 20,
        marginVertical: 15,
        textAlign: 'center',
    },
});
