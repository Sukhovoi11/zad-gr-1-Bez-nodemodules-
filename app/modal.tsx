import { Link } from 'expo-router';
import { StyleSheet, ImageBackground, Dimensions } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const { width, height } = Dimensions.get('window');

export default function ModalScreen() {
  return (
      <ImageBackground
          source={require('../assets/forest.png')}
          style={styles.background}
          resizeMode="cover"
      >
        <ThemedView style={styles.overlay}>
          <ThemedText type="title" style={styles.title}>
            This is a modal
          </ThemedText>
          <Link href="/" dismissTo style={styles.link}>
            <ThemedText type="link" style={styles.linkText}>
              Go to home screen
            </ThemedText>
          </Link>
        </ThemedView>
      </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    width,
    height,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    backgroundColor: 'rgba(0,0,0,0.6)',
    padding: 30,
    borderRadius: 15,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    color: '#FFD700',
    textShadowColor: '#000',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 6,
    marginBottom: 25,
    textAlign: 'center',
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
  linkText: {
    fontSize: 20,
    color: '#4CAF50',
    textAlign: 'center',
  },
});
