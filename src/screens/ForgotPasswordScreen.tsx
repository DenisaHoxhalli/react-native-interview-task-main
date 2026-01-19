import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/Ionicons';
import AuthLayout from '../components/AuthLayout';
import Input from '../components/Input';
import Button from '../components/Button';
import { colors, spacing, fontSize } from '../theme/colors';

type AuthStackParamList = {
  Login: undefined;
  ForgotPassword: undefined;
  ConfirmationSent: undefined;
};

type ForgotPasswordScreenNavigationProp = NativeStackNavigationProp<
  AuthStackParamList,
  'ForgotPassword'
>;

interface ForgotPasswordScreenProps {
  navigation: ForgotPasswordScreenNavigationProp;
}

const ForgotPasswordScreen: React.FC<ForgotPasswordScreenProps> = ({
  navigation,
}) => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendLink = async () => {
    if (!email) {
      Alert.alert('Error', 'Please enter your email address');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      navigation.navigate('ConfirmationSent');
    }, 1500);
  };

  const handleGoBack = () => {
    navigation.goBack();
  };

  return (
    <AuthLayout>

      <View style={styles.logoContainer}>
        <Image
          source={require('../../assets/images/logoflex.png')}
          style={styles.logoImage}
          resizeMode="contain"
        />
      </View>

      <Text style={styles.title}>You've forgotten your password?</Text>

      <Input
        placeholder="Username / Email..."
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <Text style={styles.description}>
        Please enter your username or email address{'\n'}
        so we can send you a confirmation link.
      </Text>

      <Button
        title="Send Confirmation Link"
        onPress={handleSendLink}
        loading={loading}
      />

      <TouchableOpacity
        style={styles.goBackButton}
        onPress={handleGoBack}
        activeOpacity={0.7}
      >
        <Icon name="arrow-back" size={20} color={colors.white} />
        <Text style={styles.goBackText}>Go back</Text>
      </TouchableOpacity>
    </AuthLayout>
  );
};

const styles = StyleSheet.create({
  logoContainer: {
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  logoImage: {
    width: 200,
    height: 120,
  },
  title: {
    fontSize: fontSize.md,
    color: colors.white,
    fontWeight: '400',
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  description: {
    color: colors.textLight,
    fontSize: fontSize.sm,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: spacing.lg,
  },
  goBackButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    marginTop: spacing.lg,
    paddingVertical: spacing.md,
  },
  goBackText: {
    color: colors.white,
    fontSize: fontSize.md,
  },
});

export default ForgotPasswordScreen;