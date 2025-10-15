import { Stack } from 'expo-router';

export default function RootLayout() {
    return (
        <Stack>
            <Stack.Screen name="index" options={{ title: 'Start gry' }} />
            <Stack.Screen name="personal" options={{ title: 'Las' }} />
            <Stack.Screen name="fight" options={{ title: 'Pojedynek' }} />
            <Stack.Screen name="win" options={{ title: 'Zwycięstwo' }} />
            <Stack.Screen name="lose" options={{ title: 'Przegrana' }} />
        </Stack>
    );
}
