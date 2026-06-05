import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Linking,
} from 'react-native';
import {deleteDonation, isOwner} from '../services/donationService';

function digitsOnly(phone) {
  return (phone || '').replace(/\D/g, '');
}

function whatsappUrl(phone, donation) {
  const digits = digitsOnly(phone);
  const fullNumber = digits.length === 11 ? '55' + digits : digits;
  const message = encodeURIComponent(
    `Olá! Vi a doação de "${donation.clothingType}" no app Roupa Solidária e gostaria de ajudar.`,
  );
  return `https://wa.me/${fullNumber}?text=${message}`;
}

export default function DetailScreen({route, navigation}) {
  const {donation} = route.params;
  const owner = isOwner(donation);

  function confirmDelete() {
    Alert.alert(
      'Excluir doação',
      `Tem certeza que deseja excluir "${donation.clothingType}"?`,
      [
        {text: 'Cancelar', style: 'cancel'},
        {text: 'Excluir', style: 'destructive', onPress: doDelete},
      ],
    );
  }

  async function doDelete() {
    try {
      await deleteDonation(donation.id);
      navigation.goBack();
    } catch (err) {
      Alert.alert('Erro', 'Não foi possível excluir.');
      console.error(err);
    }
  }

  function callPhone() {
    Linking.openURL(`tel:${digitsOnly(donation.phone)}`);
  }

  function openWhatsapp() {
    const url = whatsappUrl(donation.whatsapp, donation);
    Linking.openURL(url).catch(() => {
      Alert.alert(
        'WhatsApp não encontrado',
        'O WhatsApp não está instalado neste dispositivo.',
      );
    });
  }

  function sendEmail() {
    Linking.openURL(
      `mailto:${donation.email}?subject=Doação - Roupa Solidária`,
    );
  }

  function openMap() {
    const query = encodeURIComponent(
      `${donation.address}, ${donation.city}`,
    );
    Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${query}`);
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <Text style={styles.title}>{donation.clothingType}</Text>
        <Text style={styles.institution}>{donation.institution}</Text>

        <View style={styles.divider} />

        <InfoRow label="Cidade" value={donation.city} />
        {donation.size ? (
          <InfoRow label="Tamanho" value={donation.size} />
        ) : null}
        {donation.quantity > 0 ? (
          <InfoRow label="Quantidade" value={`${donation.quantity} peças`} />
        ) : null}

        {donation.address ? (
          <TouchableOpacity onPress={openMap} activeOpacity={0.7}>
            <View style={styles.row}>
              <Text style={styles.rowLabel}>Endereço:</Text>
              <Text style={[styles.rowValue, styles.link]}>
                {donation.address} 📍
              </Text>
            </View>
          </TouchableOpacity>
        ) : null}

        {donation.description ? (
          <>
            <Text style={styles.descLabel}>Descrição</Text>
            <Text style={styles.description}>{donation.description}</Text>
          </>
        ) : null}
      </View>

      <Text style={styles.contactTitle}>Entrar em contato</Text>

      {donation.whatsapp ? (
        <TouchableOpacity
          style={[styles.contactButton, styles.whatsappButton]}
          onPress={openWhatsapp}
          activeOpacity={0.85}>
          <Text style={styles.contactIcon}>💬</Text>
          <View style={styles.contactInfo}>
            <Text style={styles.contactLabel}>WhatsApp</Text>
            <Text style={styles.contactValue}>{donation.whatsapp}</Text>
          </View>
        </TouchableOpacity>
      ) : null}

      {donation.phone ? (
        <TouchableOpacity
          style={[styles.contactButton, styles.phoneButton]}
          onPress={callPhone}
          activeOpacity={0.85}>
          <Text style={styles.contactIcon}>📞</Text>
          <View style={styles.contactInfo}>
            <Text style={styles.contactLabel}>Ligar</Text>
            <Text style={styles.contactValue}>{donation.phone}</Text>
          </View>
        </TouchableOpacity>
      ) : null}

      {donation.email ? (
        <TouchableOpacity
          style={[styles.contactButton, styles.emailButton]}
          onPress={sendEmail}
          activeOpacity={0.85}>
          <Text style={styles.contactIcon}>✉️</Text>
          <View style={styles.contactInfo}>
            <Text style={styles.contactLabel}>E-mail</Text>
            <Text style={styles.contactValue}>{donation.email}</Text>
          </View>
        </TouchableOpacity>
      ) : null}

      {owner ? (
        <>
          <Text style={styles.ownerTitle}>Ações da instituição</Text>
          <View style={styles.actionRow}>
            <TouchableOpacity
              style={[styles.actionButton, styles.editButton]}
              onPress={() => navigation.navigate('AddDonation', {donation})}
              activeOpacity={0.85}>
              <Text style={styles.actionButtonText}>Editar</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionButton, styles.deleteButton]}
              onPress={confirmDelete}
              activeOpacity={0.85}>
              <Text style={styles.actionButtonText}>Excluir</Text>
            </TouchableOpacity>
          </View>
        </>
      ) : null}
    </ScrollView>
  );
}

function InfoRow({label, value}) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}:</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#f5f5f5'},
  content: {padding: 16, paddingBottom: 40},
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 10,
    elevation: 2,
  },
  title: {fontSize: 22, fontWeight: 'bold', color: '#222'},
  institution: {fontSize: 16, color: '#2E7D32', marginTop: 4},
  divider: {height: 1, backgroundColor: '#eee', marginVertical: 14},
  row: {flexDirection: 'row', marginBottom: 10},
  rowLabel: {fontSize: 14, fontWeight: '600', color: '#555', width: 100},
  rowValue: {fontSize: 14, color: '#222', flex: 1},
  link: {color: '#1976D2', textDecorationLine: 'underline'},
  descLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#555',
    marginTop: 8,
    marginBottom: 4,
  },
  description: {fontSize: 14, color: '#333', lineHeight: 20},
  contactTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginTop: 20,
    marginBottom: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  contactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 10,
    marginBottom: 8,
  },
  whatsappButton: {backgroundColor: '#25D366'},
  phoneButton: {backgroundColor: '#1976D2'},
  emailButton: {backgroundColor: '#F57C00'},
  contactIcon: {fontSize: 24, marginRight: 12},
  contactInfo: {flex: 1},
  contactLabel: {color: '#fff', fontSize: 12, opacity: 0.9},
  contactValue: {color: '#fff', fontSize: 16, fontWeight: 'bold'},
  ownerTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#666',
    marginTop: 24,
    marginBottom: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  actionRow: {flexDirection: 'row', gap: 12},
  actionButton: {flex: 1, padding: 14, borderRadius: 8, alignItems: 'center'},
  editButton: {backgroundColor: '#F57C00'},
  deleteButton: {backgroundColor: '#C62828'},
  actionButtonText: {color: '#fff', fontSize: 16, fontWeight: 'bold'},
});
