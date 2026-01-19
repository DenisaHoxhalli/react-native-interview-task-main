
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
import AuthLayout from '../components/AuthLayout';
import Input from '../components/Input';
import Button from '../components/Button';
import Checkbox from '../components/Checkbox';
import { colors, spacing, fontSize } from '../theme/colors';

type AuthStackParamList = {
  Login: undefined;
  ForgotPassword: undefined;
  ConfirmationSent: undefined;
  ProductList: undefined;
};

type LoginScreenNavigationProp = NativeStackNavigationProp<
  AuthStackParamList,
  'Login'
>;

interface LoginScreenProps {
  navigation: LoginScreenNavigationProp;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSignIn = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    
    setTimeout(() => {
      setLoading(false);
      navigation.navigate('ProductList');
    }, 1500);
  };

  const handleForgotPassword = () => {
    navigation.navigate('ForgotPassword');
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

      <Text style={styles.title}>Login to your account</Text>

      <Input
        placeholder="Username / Email..."
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <Input
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        showPasswordToggle
      />

      <View style={styles.optionsRow}>
        <Checkbox
          checked={rememberMe}
          onChange={setRememberMe}
          label="Remember me"
        />

        <TouchableOpacity
          onPress={handleForgotPassword}
          activeOpacity={0.7}
        >
          <Text style={styles.forgotText}>I forgot my password.</Text>
        </TouchableOpacity>
      </View>

      <Button
        title="Sign In"
        onPress={handleSignIn}
        loading={loading}
      />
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
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  forgotText: {
    color: colors.secondary,
    fontSize: fontSize.sm,
  },
});

export default LoginScreen;