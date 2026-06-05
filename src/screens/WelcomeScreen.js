import React, {useEffect, useState} from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {observeAuth} from '../services/authService';

export default function WelcomeScreen({navigation}) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsub = observeAuth(u => setUser(u));
    return unsub;
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.icon}>👕💚</Text>
        <Text style={styles.title}>Roupa Solidária</Text>
        <Text style={styles.subtitle}>
          Conectando quem doa com quem precisa
        </Text>
      </View>

      <View style={styles.buttons}>
        <TouchableOpacity
          style={[styles.button, styles.primaryButton]}
          onPress={() => navigation.navigate('Home')}
          activeOpacity={0.85}>
          <Text style={styles.buttonIcon}>🔍</Text>
          <View style={styles.buttonContent}>
            <Text style={styles.primaryTitle}>Quero ajudar</Text>
            <Text style={styles.primarySubtitle}>
              Veja doações disponíveis perto de você
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.secondaryButton]}
          onPress={() =>
            navigation.navigate(user ? 'MyDonations' : 'Login')
          }
          activeOpacity={0.85}>
          <Text style={styles.buttonIcon}>🏢</Text>
          <View style={styles.buttonContent}>
            <Text style={styles.secondaryTitle}>Sou uma instituição</Text>
            <Text style={styles.secondarySubtitle}>
              {user
                ? `Continuar como ${user.displayName || user.email}`
                : 'Cadastre doações disponíveis'}
            </Text>
          </View>
        </TouchableOpacity>
      </View>

      <Text style={styles.footer}>
        Trabalho acadêmico — Programação para Dispositivos Móveis
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#2E7D32'},
  header: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  icon: {fontSize: 64, marginBottom: 16},
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: '#C8E6C9',
    textAlign: 'center',
    lineHeight: 22,
  },
  buttons: {paddingHorizontal: 24, paddingBottom: 24, gap: 12},
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
  },
  primaryButton: {backgroundColor: '#fff'},
  secondaryButton: {
    backgroundColor: '#1B5E20',
    borderWidth: 2,
    borderColor: '#fff',
  },
  buttonIcon: {fontSize: 32, marginRight: 14},
  buttonContent: {flex: 1},
  primaryTitle: {fontSize: 17, fontWeight: 'bold', color: '#222'},
  primarySubtitle: {fontSize: 13, color: '#666', marginTop: 2},
  secondaryTitle: {fontSize: 17, fontWeight: 'bold', color: '#fff'},
  secondarySubtitle: {fontSize: 13, color: '#C8E6C9', marginTop: 2},
  footer: {
    color: '#A5D6A7',
    textAlign: 'center',
    fontSize: 11,
    paddingBottom: 16,
    paddingHorizontal: 32,
  },
});
