import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { colors, spacing, fontSize } from '../theme/colors';

function ConfirmationSentScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>

        <View style={styles.logoContainer}>
          <Image
            source={require('../../assets/images/logoflex.png')}
            style={styles.logoImage}
            resizeMode="contain"
          />
        </View>

        <View style={styles.goHomeContainer}>
          <TouchableOpacity
            style={styles.goHome}
            onPress={() => navigation.navigate('Login')}
            activeOpacity={0.7}
          >
            <Icon name="arrow-back" size={20} color={colors.white} />
            <Text style={styles.goHomeText}>Go home</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.description}>
          Please enter your username or email address{'\n'}
          so we can send you a confirmation link.
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Login')}
          activeOpacity={0.9}
        >
          <Text style={styles.buttonText}>Confirmation Link Sent</Text>
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2C4A5E',
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: 24,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: spacing.xxl,
    marginTop: 200, 
  },
  logoImage: {
    width: 200,
    height: 120, 
  },
  goHomeContainer: {
    alignItems: 'center', 
    marginBottom: 24,
  },
  goHome: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  arrow: {
    fontSize: 20,
    color: '#FFFFFF',
    marginRight: 8,
  },
  goHomeText: {
    color: colors.white,
    fontSize: fontSize.md,
  },
  description: {
    fontSize: 14,
    color: '#B0BEC5',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 32,
  },
  button: {
    backgroundColor: '#4DB6AC',
    borderRadius: 25, 
    paddingVertical: 16,
    paddingHorizontal: 32,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

export default ConfirmationSentScreen;