import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';

export default function DonationCard({donation, onPress}) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <Text style={styles.title}>{donation.clothingType}</Text>
      <Text style={styles.institution}>{donation.institution}</Text>

      <View style={styles.row}>
        <Text style={styles.meta}>📍 {donation.city}</Text>
        {donation.size ? (
          <Text style={styles.meta}>📏 {donation.size}</Text>
        ) : null}
        {donation.quantity > 0 ? (
          <Text style={styles.meta}>📦 {donation.quantity} peças</Text>
        ) : null}
      </View>

      <View style={styles.contactRow}>
        {donation.whatsapp ? (
          <View style={[styles.tag, styles.tagGreen]}>
            <Text style={styles.tagText}>💬 WhatsApp</Text>
          </View>
        ) : null}
        {donation.phone ? (
          <View style={[styles.tag, styles.tagBlue]}>
            <Text style={styles.tagText}>📞 Telefone</Text>
          </View>
        ) : null}
        {donation.email ? (
          <View style={[styles.tag, styles.tagOrange]}>
            <Text style={styles.tagText}>✉️ E-mail</Text>
          </View>
        ) : null}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: {width: 0, height: 2},
  },
  title: {fontSize: 17, fontWeight: 'bold', color: '#222'},
  institution: {
    fontSize: 14,
    color: '#2E7D32',
    marginTop: 2,
    marginBottom: 10,
  },
  row: {flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 8},
  meta: {fontSize: 12, color: '#666'},
  contactRow: {flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 4},
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },
  tagGreen: {backgroundColor: '#E8F5E9'},
  tagBlue: {backgroundColor: '#E3F2FD'},
  tagOrange: {backgroundColor: '#FFF3E0'},
  tagText: {fontSize: 10, color: '#333', fontWeight: '600'},
});
