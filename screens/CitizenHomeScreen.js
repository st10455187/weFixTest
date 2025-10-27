import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  ScrollView,
  SafeAreaView,
  Platform,
  StatusBar,
  StyleSheet,
  Image,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import reportsSeed from '../data/reportsSeed.json';

const COLORS = {
  background: '#E8E3E1',
  inputBackground: '#ffffff',
  primaryText: '#000000',
  secondaryText: '#4c4c4c',
  button: '#000000',
};

export default function CitizenHomeScreen({ navigation }) {
  const [reports] = useState(reportsSeed.slice(0, 3));
  const [reportType, setReportType] = useState('Streetlights');
  const [description, setDescription] = useState('');
  const [streetName, setStreetName] = useState('');
  const [streetNumber, setStreetNumber] = useState('');
  const [city, setCity] = useState('');
  const [isDropdownVisible, setDropdownVisible] = useState(false);

  // Dropdown list of issues
  const issueTypes = [
    'Streetlights',
    'Potholes',
    'Garbage Collection',
    'Water Leakage',
    'Sewage Problems',
    'Illegal Dumping',
    'Road Damage',
    'Noise Pollution',
    'Broken Traffic Lights',
    'Other',
  ];

  const handleSubmit = () => {
    console.log('Report Submitted:', {
      reportType,
      description,
      streetName,
      streetNumber,
      city,
    });
  };

  const ReportCard = ({ report }) => (
    <View style={styles.card}>
      <View style={styles.cardContent}>
        <Image
          source={{
            uri:
              report.imageUrl ||
              'https://via.placeholder.com/100x100?text=Report',
          }}
          style={styles.cardImage}
        />
        <View style={{ flex: 1 }}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>{report.category}</Text>
            <Text
              style={[
                styles.cardStatus,
                {
                  color:
                    report.status === 'Resolved'
                      ? '#4AC87F'
                      : report.status === 'In Progress'
                      ? '#55C2E7'
                      : '#FF4A7F',
                },
              ]}>
              {report.status}
            </Text>
          </View>
          <View style={styles.detailRow}>
            <Ionicons name="location-outline" size={14} color="#555" />
            <Text style={styles.detailText}>{report.address}</Text>
          </View>
          <View style={styles.detailRow}>
            <Ionicons name="business-outline" size={14} color="#555" />
            <Text style={styles.detailText}>{report.municipality}</Text>
          </View>
          <Text style={styles.cardDescription} numberOfLines={2}>
            {report.description}
          </Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.openDrawer()}>
            <Ionicons
              name="menu-outline"
              size={28}
              color={COLORS.primaryText}
            />
          </TouchableOpacity>
          <Image
            source={{
              uri: 'https://randomuser.me/api/portraits/men/11.jpg',
            }}
            style={styles.profileImage}
          />
        </View>

        {/* Greeting */}
        <Text style={styles.hiText}>Hi</Text>
        <Text style={styles.nameText}>James</Text>

        {/* Form */}
        <Text style={styles.formTitle}>Create a report</Text>

        {/* Dropdown Selector */}
        <TouchableOpacity
          style={styles.dropdown}
          onPress={() => setDropdownVisible(true)}>
          <Text style={styles.dropdownText}>{reportType}</Text>
          <Ionicons name="chevron-down" size={20} color={COLORS.primaryText} />
        </TouchableOpacity>

        {/* Dropdown Modal */}
        <Modal
          visible={isDropdownVisible}
          transparent
          animationType="fade"
          onRequestClose={() => setDropdownVisible(false)}>
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPressOut={() => setDropdownVisible(false)}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Select Issue Type</Text>
              {issueTypes.map((type, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.modalOption,
                    reportType === type && { backgroundColor: '#E5E5E5' },
                  ]}
                  onPress={() => {
                    setReportType(type);
                    setDropdownVisible(false);
                  }}>
                  <Text style={styles.modalOptionText}>{type}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </TouchableOpacity>
        </Modal>

        {/* Description */}
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Describe the issue..."
          placeholderTextColor="#999"
          multiline
          value={description}
          onChangeText={setDescription}
        />

        {/* Street Fields */}
        <TextInput
          style={styles.input}
          placeholder="Street Name"
          placeholderTextColor="#999"
          value={streetName}
          onChangeText={setStreetName}
        />

        <TextInput
          style={styles.input}
          placeholder="Street Number"
          placeholderTextColor="#999"
          value={streetNumber}
          onChangeText={setStreetNumber}
        />

        <TextInput
          style={styles.input}
          placeholder="City"
          placeholderTextColor="#999"
          value={city}
          onChangeText={setCity}
        />

        {/* Submit Button */}
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitText}>Submit report</Text>
        </TouchableOpacity>

        {/* Reports List */}
        <Text style={[styles.formTitle, { marginTop: 30 }]}>Your Reports</Text>
        <FlatList
          data={reports}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => <ReportCard report={item} />}
          scrollEnabled={false}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingBottom: 120,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  hiText: {
    fontSize: 32,
    fontWeight: '800',
    color: COLORS.primaryText,
  },
  nameText: {
    fontSize: 22,
    color: COLORS.secondaryText,
    marginBottom: 30,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.primaryText,
    marginBottom: 15,
  },
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 55,
    backgroundColor: COLORS.inputBackground,
    borderRadius: 12,
    paddingHorizontal: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  dropdownText: {
    fontSize: 16,
    color: COLORS.primaryText,
  },
  input: {
    backgroundColor: COLORS.inputBackground,
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 16,
    height: 55,
    marginBottom: 15,
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
    paddingTop: 15,
  },
  submitButton: {
    backgroundColor: COLORS.button,
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 10,
  },
  submitText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 10,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  cardContent: { flexDirection: 'row' },
  cardImage: {
    width: 100,
    height: 100,
    borderRadius: 10,
    marginRight: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  cardTitle: { fontSize: 18, fontWeight: '700', color: '#000' },
  cardStatus: { fontSize: 13, fontWeight: '600' },
  detailRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 2 },
  detailText: { fontSize: 12, color: '#555', marginLeft: 4 },
  cardDescription: { fontSize: 13, color: '#777', marginTop: 5 },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    width: '80%',
    borderRadius: 15,
    padding: 20,
  },
  modalTitle: {
    fontWeight: '700',
    fontSize: 18,
    marginBottom: 10,
  },
  modalOption: {
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderColor: '#eee',
    borderRadius: 8,
  },
  modalOptionText: {
    fontSize: 16,
    color: '#000',
  },
});
