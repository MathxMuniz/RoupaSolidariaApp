// Funções de CRUD das doações no Firestore
// Cada doação guarda o ownerId, que é o ID do usuário que criou
// Isso permite controlar quem pode editar ou excluir

import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  where,
  Timestamp,
} from 'firebase/firestore';
import {db, auth} from '../firebaseConfig';

const COLLECTION = 'donations';

// Adiciona uma nova doação ligada ao usuário logado
export async function addDonation(donation) {
  const user = auth.currentUser;
  if (!user) throw new Error('Você precisa estar logado para cadastrar.');

  const docRef = await addDoc(collection(db, COLLECTION), {
    ...donation,
    ownerId: user.uid,
    ownerEmail: user.email,
    createdAt: Timestamp.now(),
  });
  return docRef.id;
}

// Busca todas as doações (lista pública)
export async function getDonations() {
  const q = query(collection(db, COLLECTION), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(d => ({id: d.id, ...d.data()}));
}

// Busca apenas as doações do usuário logado
export async function getMyDonations() {
  const user = auth.currentUser;
  if (!user) return [];

  const q = query(
    collection(db, COLLECTION),
    where('ownerId', '==', user.uid),
    orderBy('createdAt', 'desc'),
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(d => ({id: d.id, ...d.data()}));
}

// Atualiza uma doação
export async function updateDonation(id, donation) {
  const user = auth.currentUser;
  if (!user) throw new Error('Você precisa estar logado para editar.');
  await updateDoc(doc(db, COLLECTION, id), donation);
}

// Remove uma doação
export async function deleteDonation(id) {
  const user = auth.currentUser;
  if (!user) throw new Error('Você precisa estar logado para excluir.');
  await deleteDoc(doc(db, COLLECTION, id));
}

// Checa se o usuário logado é o dono da doação
export function isOwner(donation) {
  const user = auth.currentUser;
  return !!user && donation?.ownerId === user.uid;
}
