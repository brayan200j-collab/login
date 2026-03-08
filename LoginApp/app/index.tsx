import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  SafeAreaView,
  Alert,
  ScrollView
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function LoginScreen() {

  const handleGoogleLogin = () => {
    Alert.alert(
      'Configuración requerida',
      'Para conectar con Google:\n\n1. Ve a Google Cloud Console\n2. Crea un proyecto OAuth 2.0\n3. Obtén tu CLIENT_ID\n4. Configura el redirect URI\n\nLuego reemplaza los valores en el código.',
      [{ text: 'OK' }]
    );
  };

  const handleGitHubLogin = () => {
    Alert.alert(
      'Configuración requerida',
      'Para conectar con GitHub:\n\n1. Ve a GitHub Developer Settings\n2. Crea una nueva OAuth App\n3. Obtén tu CLIENT_ID\n4. Configura el callback URL\n\nLuego reemplaza los valores en el código.',
      [{ text: 'OK' }]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.loginContainer}>
          <View style={styles.loginHeader}>
            <Text style={styles.title}>Living Sport</Text>
            <Text style={styles.subtitle}>Inicia sesión para continuar</Text>
          </View>

          {/* Google Login Button */}
          <TouchableOpacity 
            style={[styles.socialButton, styles.googleButton]} 
            onPress={handleGoogleLogin}
            activeOpacity={0.7}
          >
            <Ionicons name="logo-google" size={24} color="#4285F4" />
            <Text style={styles.socialButtonText}>Continuar con Google</Text>
          </TouchableOpacity>

          {/* GitHub Login Button */}
          <TouchableOpacity 
            style={[styles.socialButton, styles.githubButton]} 
            onPress={handleGitHubLogin}
            activeOpacity={0.7}
          >
            <Ionicons name="logo-github" size={24} color="#333" />
            <Text style={styles.socialButtonText}>Continuar con GitHub</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  loginContainer: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 40,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 5,
  },
  loginHeader: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    marginBottom: 15,
    gap: 12,
  },
  googleButton: {
    backgroundColor: '#f8f9fa',
  },
  githubButton: {
    backgroundColor: '#f8f9fa',
  },
  socialButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
});

