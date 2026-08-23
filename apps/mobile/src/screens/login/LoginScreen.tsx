// LoginScreen.tsx

import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../auth/AuthProvider';
import { LoadingOverlay } from '../../components/loader/Loader';

type LoginScreenProps = {
  onLogin?: (username: string, password: string) => void;
  onContactAdmin?: () => void;
};

export const LoginScreen = ({
  onLogin,
  onContactAdmin,
}: LoginScreenProps) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const {
      loading,
      login
    } = useAuth();

  async function handleLogin() {
    try {
      // setError('');
      await login(email, password);
    } catch (error: any) {
      console.error(error);

      // setError(
      //   error?.response?.data?.message ||
      //     'Login failed. Please try again.',
      // );
    }
  }


  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.content}>
          {/* Brand */}
          <View style={styles.brandContainer}>
            <View style={styles.logo}>
              <Text style={styles.logoText}>CT</Text>
            </View>

            <Text style={styles.brandName}>Choudhary Trading</Text>

            <Text style={styles.brandSubtitle}>
              Secure Portal Access
            </Text>
          </View>

          {/* Login Form */}
          <View style={styles.form}>
            <View style={styles.field}>
              <Text style={styles.label}>EMAIL</Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="Enter your Mail"
                keyboardType='email-address'
                textContentType='emailAddress'
                placeholderTextColor={colors.placeholder}
                autoCapitalize="none"
                autoCorrect={false}
                style={styles.input}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>PASSWORD</Text>

              <View style={styles.passwordWrapper}>
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Enter your password"
                  placeholderTextColor={colors.placeholder}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
                  style={styles.passwordInput}
                />

                <Pressable
                  hitSlop={8}
                  onPress={() => setShowPassword(value => !value)}
                >
                  <Text style={styles.showPassword}>
                    {showPassword ? 'Hide' : 'Show'}
                  </Text>
                </Pressable>
              </View>
            </View>

            <Pressable
              onPress={handleLogin}
              style={({ pressed }) => [
                styles.loginButton,
                pressed && styles.loginButtonPressed,
              ]}
            >
              <Text style={styles.loginButtonText}>
                Access Dashboard
              </Text>

              <Text style={styles.loginArrow}>→</Text>
            </Pressable>
          </View>

          {/* Contact Admin */}
          <Pressable
            onPress={onContactAdmin}
            style={styles.contactButton}
          >
            <Text style={styles.contactIcon}>?</Text>

            <Text style={styles.contactText}>
              Contact Admin
            </Text>
          </Pressable>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Authorized personnel only
          </Text>

          <Text style={styles.footerText}>
            © 2026 Choudhary Trading
          </Text>
        </View>
      </KeyboardAvoidingView>
      {loading && <LoadingOverlay />}
    </SafeAreaView>
  );
};

const colors = {
  background: '#F7FAF8',
  surface: '#FFFFFF',
  primary: '#006B50',
  primaryDark: '#00543F',
  primaryLight: '#E7F2EE',
  textPrimary: '#17352D',
  textSecondary: '#6E7F79',
  placeholder: '#A8B4B0',
  border: '#E0E8E4',
  white: '#FFFFFF',
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },

  container: {
    flex: 1,
    justifyContent: 'space-between',
  },

  content: {
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
    paddingTop: 60,
  },

  brandContainer: {
    alignItems: 'center',
    marginBottom: 36,
  },

  logo: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    borderRadius: 10,
    backgroundColor: colors.primaryLight,
  },

  logoText: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.primary,
  },

  brandName: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '700',
    letterSpacing: -0.3,
    color: colors.primary,
  },

  brandSubtitle: {
    marginTop: 3,
    fontSize: 9,
    fontWeight: '500',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: colors.textSecondary,
  },

  form: {
    alignSelf: 'center',
    height: '50%',
    width: '85%',
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10
  },

  field: {
    width: '85%',
    height: 50,
    marginBottom: 40
  },

  label: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: colors.textSecondary,
    marginBottom: 10
  },

  input: {
    height: 44,
    paddingHorizontal: 13,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 7,
    backgroundColor: colors.surface,
    fontSize: 13,
    color: colors.textPrimary,
  },

  passwordWrapper: {
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 13,
    paddingRight: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 7,
    backgroundColor: colors.surface,
  },

  passwordInput: {
    flex: 1,
    height: '100%',
    padding: 0,
    fontSize: 13,
    color: colors.textPrimary,
  },

  showPassword: {
    fontSize: 10,
    fontWeight: '600',
    color: colors.primary,
  },

  loginButton: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
    borderRadius: 7,
    backgroundColor: colors.primary,
    width: '85%'
  },

  loginButtonPressed: {
    backgroundColor: colors.primaryDark,
    transform: [{ scale: 0.99 }],
  },

  loginButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.white,
  },

  loginArrow: {
    marginLeft: 8,
    fontSize: 15,
    fontWeight: '600',
    color: colors.white,
  },

  contactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: 24,
    padding: 8,
  },

  contactIcon: {
    width: 15,
    height: 15,
    marginRight: 6,
    textAlign: 'center',
    lineHeight: 15,
    borderRadius: 8,
    backgroundColor: colors.primaryLight,
    fontSize: 9,
    fontWeight: '700',
    color: colors.primary,
  },

  contactText: {
    fontSize: 10,
    fontWeight: '500',
    color: colors.textSecondary,
  },

  footer: {
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 20,
  },

  footerText: {
    fontSize: 8,
    lineHeight: 14,
    color: colors.placeholder,
  },
});