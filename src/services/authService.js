// Funções relacionadas à autenticação das instituições

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from 'firebase/auth';
import {auth} from '../firebaseConfig';

// Cria uma nova conta de instituição
export async function register(email, password, institutionName) {
  const credential = await createUserWithEmailAndPassword(
    auth,
    email,
    password,
  );
  await updateProfile(credential.user, {displayName: institutionName});
  return credential.user;
}

// Faz o login
export async function login(email, password) {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  return credential.user;
}

// Desloga o usuário atual
export async function logout() {
  await signOut(auth);
}

// Observa mudanças no estado de login
export function observeAuth(callback) {
  return onAuthStateChanged(auth, callback);
}

// Retorna o usuário logado, ou null
export function currentUser() {
  return auth.currentUser;
}

// Traduz códigos de erro do Firebase para português
export function authErrorMessage(error) {
  const code = error?.code || '';
  switch (code) {
    case 'auth/email-already-in-use':
      return 'Este e-mail já está cadastrado.';
    case 'auth/invalid-email':
      return 'E-mail inválido.';
    case 'auth/weak-password':
      return 'A senha deve ter pelo menos 6 caracteres.';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'E-mail ou senha incorretos.';
    case 'auth/network-request-failed':
      return 'Sem conexão com a internet.';
    case 'auth/too-many-requests':
      return 'Muitas tentativas. Tente novamente em alguns minutos.';
    default:
      return 'Erro: ' + (error?.message || 'tente novamente.');
  }
}
