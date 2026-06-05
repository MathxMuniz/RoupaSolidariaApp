import React, {useState, useCallback} from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import {getDonations} from '../services/donationService';
import DonationCard from '../components/DonationCard';

export default function HomeScreen({navigation}) {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  async function load() {
    try {
      const data = await getDonations();
      setDonations(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useFocusEffect(
    useCallback(() => {
      load();
    }, []),
  );

  function onRefresh() {
    setRefreshing(true);
    load();
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2E7D32" />
        <Text style={styles.loadingText}>Carregando doações...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {donations.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>👕</Text>
          <Text style={styles.emptyText}>
            Nenhuma doação disponível no momento
          </Text>
          <Text style={styles.emptySubtext}>
            Volte mais tarde — novas doações podem aparecer a qualquer momento.
          </Text>
        </View>
      ) : (
        <FlatList
          data={donations}
          keyExtractor={item => item.id}
          renderItem={({item}) => (
            <DonationCard
              donation={item}
              onPress={() => navigation.navigate('Detail', {donation: item})}
            />
          )}
          contentContainerStyle={styles.list}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={['#2E7D32']}
            />
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#f5f5f5'},
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  loadingText: {marginTop: 12, color: '#666'},
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyIcon: {fontSize: 64, marginBottom: 16},
  emptyText: {
    fontSize: 18,
    color: '#333',
    textAlign: 'center',
    marginBottom: 8,
    fontWeight: '600',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#777',
    textAlign: 'center',
    lineHeight: 20,
  },
  list: {padding: 12, paddingBottom: 24},
});
