// Configuração do Firebase para o app Roupa Solidária

import {Platform} from 'react-native';
import {initializeApp} from 'firebase/app';
import {getFirestore} from 'firebase/firestore';
import {initializeAuth, getAuth, getReactNativePersistence} from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: 'AIzaSyDtIyVijjNiY_PuSmFzehuQK4voxSP5e9U',
  authDomain: 'roupa-solidaria-7a53f.firebaseapp.com',
  projectId: 'roupa-solidaria-7a53f',
  storageBucket: 'roupa-solidaria-7a53f.firebasestorage.app',
  messagingSenderId: '221663794476',
  appId: '1:221663794476:web:3b6d1a29b9986b49704889',
};

const app = initializeApp(firebaseConfig);

// No navegador usa getAuth, no celular usa initializeAuth com AsyncStorage
let authInstance;
if (Platform.OS === 'web') {
  authInstance = getAuth(app);
} else {
  authInstance = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
}

export const auth = authInstance;
export const db = getFirestore(app);