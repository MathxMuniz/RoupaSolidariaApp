import React, {useState, useCallback} from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import {getMyDonations} from '../services/donationService';
import {logout, currentUser} from '../services/authService';
import DonationCard from '../components/DonationCard';

export default function MyDonationsScreen({navigation}) {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = currentUser();

  async function load() {
    try {
      const data = await getMyDonations();
      setDonations(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useFocusEffect(
    useCallback(() => {
      load();
    }, []),
  );

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={confirmLogout} style={{paddingRight: 4}}>
          <Text style={{color: '#fff', fontSize: 14, fontWeight: 'bold'}}>
            Sair
          </Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  function confirmLogout() {
    Alert.alert('Sair', 'Deseja realmente sair da sua conta?', [
      {text: 'Cancelar', style: 'cancel'},
      {
        text: 'Sair',
        style: 'destructive',
        onPress: async () => {
          await logout();
          navigation.reset({index: 0, routes: [{name: 'Welcome'}]});
        },
      },
    ]);
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2E7D32" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.banner}>
        <Text style={styles.bannerName}>
          {user?.displayName || 'Instituição'}
        </Text>
        <Text style={styles.bannerEmail}>{user?.email}</Text>
      </View>

      {donations.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>📦</Text>
          <Text style={styles.emptyText}>
            Sua instituição ainda não cadastrou doações
          </Text>
          <Text style={styles.emptySubtext}>
            Toque no botão + para cadastrar a primeira doação disponível.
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
        />
      )}

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddDonation')}
        activeOpacity={0.85}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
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
  banner: {
    backgroundColor: '#E8F5E9',
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#C8E6C9',
  },
  bannerName: {fontSize: 15, fontWeight: 'bold', color: '#1B5E20'},
  bannerEmail: {fontSize: 12, color: '#558B2F', marginTop: 2},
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
  list: {padding: 12, paddingBottom: 100},
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#2E7D32',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 4,
    shadowOffset: {width: 0, height: 3},
  },
  fabText: {fontSize: 30, color: '#fff', fontWeight: 'bold', lineHeight: 34},
});
