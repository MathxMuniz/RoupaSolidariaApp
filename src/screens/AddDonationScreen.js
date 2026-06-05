import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {addDonation, updateDonation} from '../services/donationService';

// Formata o telefone no padrão (XX) XXXXX-XXXX
function formatPhone(value) {
  const digits = value.replace(/\D/g, '');
  const limited = digits.slice(0, 11);

  if (limited.length <= 2) {
    return limited.length === 0 ? '' : `(${limited}`;
  }
  if (limited.length <= 7) {
    return `(${limited.slice(0, 2)}) ${limited.slice(2)}`;
  }
  return `(${limited.slice(0, 2)}) ${limited.slice(2, 7)}-${limited.slice(7)}`;
}

export default function AddDonationScreen({route, navigation}) {
  const editing = route.params?.donation;

  const [institution, setInstitution] = useState(editing?.institution || '');
  const [clothingType, setClothingType] = useState(
    editing?.clothingType || '',
  );
  const [size, setSize] = useState(editing?.size || '');
  const [quantity, setQuantity] = useState(
    editing?.quantity?.toString() || '',
  );
  const [city, setCity] = useState(editing?.city || '');
  const [address, setAddress] = useState(editing?.address || '');
  const [phone, setPhone] = useState(editing?.phone || '');
  const [whatsapp, setWhatsapp] = useState(editing?.whatsapp || '');
  const [email, setEmail] = useState(editing?.email || '');
  const [description, setDescription] = useState(editing?.description || '');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    navigation.setOptions({
      title: editing ? 'Editar Doação' : 'Cadastrar Doação',
    });
  }, [editing, navigation]);

  async function save() {
    if (!institution.trim() || !clothingType.trim() || !city.trim()) {
      Alert.alert(
        'Campos obrigatórios',
        'Preencha ao menos: instituição, tipo de roupa e cidade.',
      );
      return;
    }

    if (!phone.trim() && !whatsapp.trim() && !email.trim()) {
      Alert.alert(
        'Contato obrigatório',
        'Informe pelo menos uma forma de contato (telefone, WhatsApp ou e-mail).',
      );
      return;
    }

    setSaving(true);
    try {
      const data = {
        institution: institution.trim(),
        clothingType: clothingType.trim(),
        size: size.trim(),
        quantity: parseInt(quantity, 10) || 0,
        city: city.trim(),
        address: address.trim(),
        phone: phone.trim(),
        whatsapp: whatsapp.trim(),
        email: email.trim(),
        description: description.trim(),
      };

      if (editing) {
        await updateDonation(editing.id, data);
        Alert.alert('Sucesso', 'Doação atualizada com sucesso!');
      } else {
        await addDonation(data);
        Alert.alert('Sucesso', 'Doação cadastrada com sucesso!');
      }
      navigation.goBack();
    } catch (err) {
      Alert.alert(
        'Erro',
        'Não foi possível salvar. Verifique sua conexão e tente novamente.',
      );
      console.error(err);
    } finally {
      setSaving(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={{flex: 1}}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled">
        <Text style={styles.intro}>
          Preencha os dados da doação. Campos com * são obrigatórios.{'\n'}
          Informe pelo menos uma forma de contato.
        </Text>

        <Text style={styles.section}>Sobre a doação</Text>

        <Text style={styles.label}>Instituição *</Text>
        <TextInput
          style={styles.input}
          value={institution}
          onChangeText={setInstitution}
          placeholder="Ex: Lar dos Meninos"
          placeholderTextColor="#999"
        />

        <Text style={styles.label}>Tipo de roupa *</Text>
        <TextInput
          style={styles.input}
          value={clothingType}
          onChangeText={setClothingType}
          placeholder="Ex: Casacos infantis, calças jeans..."
          placeholderTextColor="#999"
        />

        <Text style={styles.label}>Tamanho</Text>
        <TextInput
          style={styles.input}
          value={size}
          onChangeText={setSize}
          placeholder="Ex: P, M, G, 8 anos, variados..."
          placeholderTextColor="#999"
        />

        <Text style={styles.label}>Quantidade aproximada</Text>
        <TextInput
          style={styles.input}
          value={quantity}
          onChangeText={setQuantity}
          keyboardType="numeric"
          placeholder="Ex: 30"
          placeholderTextColor="#999"
        />

        <Text style={styles.section}>Localização</Text>

        <Text style={styles.label}>Cidade *</Text>
        <TextInput
          style={styles.input}
          value={city}
          onChangeText={setCity}
          placeholder="Ex: Rio de Janeiro - RJ"
          placeholderTextColor="#999"
        />

        <Text style={styles.label}>Endereço completo</Text>
        <TextInput
          style={styles.input}
          value={address}
          onChangeText={setAddress}
          placeholder="Ex: Rua das Flores, 123 - Centro"
          placeholderTextColor="#999"
        />

        <Text style={styles.section}>Contato</Text>

        <Text style={styles.label}>Telefone</Text>
        <TextInput
          style={styles.input}
          value={phone}
          onChangeText={v => setPhone(formatPhone(v))}
          placeholder="Ex: (21) 99999-9999"
          placeholderTextColor="#999"
          keyboardType="phone-pad"
        />

        <Text style={styles.label}>WhatsApp</Text>
        <TextInput
          style={styles.input}
          value={whatsapp}
          onChangeText={v => setWhatsapp(formatPhone(v))}
          placeholder="Ex: (21) 99999-9999"
          placeholderTextColor="#999"
          keyboardType="phone-pad"
        />

        <Text style={styles.label}>E-mail</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="contato@instituicao.com"
          placeholderTextColor="#999"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.section}>Detalhes</Text>

        <Text style={styles.label}>Descrição / Observações</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={4}
          placeholder="Estado das peças, horário para retirada, requisitos, etc."
          placeholderTextColor="#999"
        />

        <TouchableOpacity
          style={[styles.button, saving && styles.buttonDisabled]}
          onPress={save}
          disabled={saving}
          activeOpacity={0.85}>
          {saving ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>
              {editing ? 'Atualizar' : 'Cadastrar'}
            </Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#fff'},
  content: {padding: 16, paddingBottom: 40},
  intro: {
    fontSize: 13,
    color: '#666',
    marginBottom: 8,
    fontStyle: 'italic',
    lineHeight: 18,
  },
  section: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginTop: 20,
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginTop: 12,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fafafa',
    color: '#222',
  },
  textArea: {minHeight: 100, textAlignVertical: 'top'},
  button: {
    backgroundColor: '#2E7D32',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 28,
  },
  buttonDisabled: {opacity: 0.7},
  buttonText: {color: '#fff', fontSize: 16, fontWeight: 'bold'},
});
