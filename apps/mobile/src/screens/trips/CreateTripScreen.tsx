import React, {useState} from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const suppliers = ['Supplier One', 'Supplier Two', 'Supplier Three'];
const sellers = ['Seller One', 'Seller Two', 'Seller Three'];
const agents = ['Agent One', 'Agent Two', 'Agent Three'];
const parties = ['Party One', 'Party Two', 'Party Three'];
const roles = ['Broker', 'Commission Agent', 'Sales Agent'];

const emptySource = () => ({
  supplier: '',
  label: '',
  weight: '0.00',
  rate: '0.00',
});

const emptyDestination = () => ({
  seller: '',
  label: '',
  weight: '0.00',
  rate: '0.00',
});

const emptyCommission = () => ({
  agent: '',
  party: '',
  role: '',
  amount: '0.00',
});

export default function CreateTrip() {
  const [tripDate, setTripDate] = useState('');
  const [truckRegistration, setTruckRegistration] = useState('');
  const [driver, setDriver] = useState('');

  const [sources, setSources] = useState([emptySource()]);
  const [destinations, setDestinations] = useState([
    emptyDestination(),
  ]);
  const [commissions, setCommissions] = useState([
    emptyCommission(),
  ]);

  const [transportAmount, setTransportAmount] = useState('');
  const [otherCosts, setOtherCosts] = useState('');

  // ---------------------------------------------------------
  // Generic picker
  // ---------------------------------------------------------

  const openPicker = (title, options, callback) => {
    Alert.alert(
      title,
      '',
      [
        ...options.map(option => ({
          text: option,
          onPress: () => callback(option),
        })),
        {
          text: 'Cancel',
          style: 'cancel',
        },
      ],
      {
        cancelable: true,
      },
    );
  };

  // ---------------------------------------------------------
  // Sources
  // ---------------------------------------------------------

  const updateSource = (index, field, value) => {
    setSources(previous =>
      previous.map((item, i) =>
        i === index
          ? {
              ...item,
              [field]: value,
            }
          : item,
      ),
    );
  };

  const addSource = () => {
    setSources(previous => [
      ...previous,
      emptySource(),
    ]);
  };

  // ---------------------------------------------------------
  // Destinations
  // ---------------------------------------------------------

  const updateDestination = (index, field, value) => {
    setDestinations(previous =>
      previous.map((item, i) =>
        i === index
          ? {
              ...item,
              [field]: value,
            }
          : item,
      ),
    );
  };

  const addDestination = () => {
    setDestinations(previous => [
      ...previous,
      emptyDestination(),
    ]);
  };

  // ---------------------------------------------------------
  // Commissions
  // ---------------------------------------------------------

  const updateCommission = (index, field, value) => {
    setCommissions(previous =>
      previous.map((item, i) =>
        i === index
          ? {
              ...item,
              [field]: value,
            }
          : item,
      ),
    );
  };

  const addCommission = () => {
    setCommissions(previous => [
      ...previous,
      emptyCommission(),
    ]);
  };

  // ---------------------------------------------------------
  // Initialize
  // ---------------------------------------------------------

  const initializeTrip = () => {
    const payload = {
      tripDate,
      truckRegistration,
      driver,
      sources,
      destinations,
      commissions,
      transportAmount,
      otherCosts,
    };

    console.log('TRIP PAYLOAD:', payload);

    Alert.alert(
      'Initialize Trip',
      'Trip is ready to be initialized.',
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>

        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}>

          {/* ------------------------------------------------ */}
          {/* HEADER */}
          {/* ------------------------------------------------ */}

          <View style={styles.header}>
            <Text style={styles.title}>
              Trip Initialization
            </Text>

            <Text style={styles.subtitle}>
              Configure logistics, cargo, and routing for the next
              {'\n'}
              export manifest.
            </Text>
          </View>

          {/* ------------------------------------------------ */}
          {/* LOGISTICS */}
          {/* ------------------------------------------------ */}

          <Section
            icon="▣"
            title="Logistics Assignment">

            <Label text="TRIP DATE" />

            <Input
              value={tripDate}
              onChangeText={setTripDate}
              placeholder="mm/dd/yyyy"
              leftIcon="▣"
            />

            <Label text="TRUCK REGISTRATION" />

            <Input
              value={truckRegistration}
              onChangeText={setTruckRegistration}
              placeholder="e.g., MH-12-AB-1234"
            />

            <Label text="ASSIGNED DRIVER" />

            <Input
              value={driver}
              onChangeText={setDriver}
              placeholder="Search partner directory..."
              leftIcon="⌕"
            />
          </Section>

          {/* ------------------------------------------------ */}
          {/* SOURCES */}
          {/* ------------------------------------------------ */}

          <Section
            icon="▣"
            title="Sources (Suppliers)">

            {sources.map((source, index) => (
              <View key={index}>

                {index > 0 && (
                  <View style={styles.itemDivider} />
                )}

                <Label text="SUPPLIER" />

                <Select
                  value={source.supplier}
                  placeholder="Select Supplier..."
                  onPress={() =>
                    openPicker(
                      'Select Supplier',
                      suppliers,
                      value =>
                        updateSource(
                          index,
                          'supplier',
                          value,
                        ),
                    )
                  }
                />

                <Label text="LABEL" />

                <Input
                  value={source.label}
                  onChangeText={(value: string) =>
                    updateSource(
                      index,
                      'label',
                      value,
                    )
                  }
                  placeholder="Source Label"
                />

                <Label text="WEIGHT (MT)" />

                <Input
                  value={source.weight}
                  onChangeText={value =>
                    updateSource(
                      index,
                      'weight',
                      value,
                    )
                  }
                  keyboardType="decimal-pad"
                  placeholder="0.00"
                />

                <Label text="RATE" />

                <Input
                  value={source.rate}
                  onChangeText={value =>
                    updateSource(
                      index,
                      'rate',
                      value,
                    )
                  }
                  keyboardType="decimal-pad"
                  placeholder="0.00"
                />
              </View>
            ))}

            <AddButton
              text="Add Source"
              onPress={addSource}
            />
          </Section>

          {/* ------------------------------------------------ */}
          {/* DESTINATIONS */}
          {/* ------------------------------------------------ */}

          <Section
            icon="⌂"
            title="Destinations (Sellers)">

            {destinations.map((destination, index) => (
              <View key={index}>

                {index > 0 && (
                  <View style={styles.itemDivider} />
                )}

                <Label text="SELLER" />

                <Select
                  value={destination.seller}
                  placeholder="Select Seller..."
                  onPress={() =>
                    openPicker(
                      'Select Seller',
                      sellers,
                      value =>
                        updateDestination(
                          index,
                          'seller',
                          value,
                        ),
                    )
                  }
                />

                <Label text="LABEL" />

                <Input
                  value={destination.label}
                  onChangeText={value =>
                    updateDestination(
                      index,
                      'label',
                      value,
                    )
                  }
                  placeholder="Destination Label"
                />

                <Label text="WEIGHT (MT)" />

                <Input
                  value={destination.weight}
                  onChangeText={value =>
                    updateDestination(
                      index,
                      'weight',
                      value,
                    )
                  }
                  keyboardType="decimal-pad"
                  placeholder="0.00"
                />

                <Label text="RATE" />

                <Input
                  value={destination.rate}
                  onChangeText={value =>
                    updateDestination(
                      index,
                      'rate',
                      value,
                    )
                  }
                  keyboardType="decimal-pad"
                  placeholder="0.00"
                />
              </View>
            ))}

            <AddButton
              text="Add Destination"
              onPress={addDestination}
            />
          </Section>

          {/* ------------------------------------------------ */}
          {/* COMMISSIONS */}
          {/* ------------------------------------------------ */}

          <Section
            icon="▣"
            title="Commissions (Agents)">

            {commissions.map((commission, index) => (
              <View key={index}>

                {index > 0 && (
                  <View style={styles.itemDivider} />
                )}

                <Label text="AGENT" />

                <Select
                  value={commission.agent}
                  placeholder="Select Agent..."
                  onPress={() =>
                    openPicker(
                      'Select Agent',
                      agents,
                      value =>
                        updateCommission(
                          index,
                          'agent',
                          value,
                        ),
                    )
                  }
                />

                <Label text="ASSOCIATED PARTY" />

                <Select
                  value={commission.party}
                  placeholder="Select Party..."
                  onPress={() =>
                    openPicker(
                      'Select Party',
                      parties,
                      value =>
                        updateCommission(
                          index,
                          'party',
                          value,
                        ),
                    )
                  }
                />

                <Label text="COMMISSION ROLE" />

                <Select
                  value={commission.role}
                  placeholder="Select Role..."
                  onPress={() =>
                    openPicker(
                      'Select Role',
                      roles,
                      value =>
                        updateCommission(
                          index,
                          'role',
                          value,
                        ),
                    )
                  }
                />

                <Label text="AMOUNT" />

                <Input
                  value={commission.amount}
                  onChangeText={value =>
                    updateCommission(
                      index,
                      'amount',
                      value,
                    )
                  }
                  keyboardType="decimal-pad"
                  placeholder="0.00"
                />
              </View>
            ))}

            <AddButton
              text="Add Commission"
              onPress={addCommission}
            />
          </Section>

          {/* ------------------------------------------------ */}
          {/* FINANCIALS */}
          {/* ------------------------------------------------ */}

          <Section
            icon="▣"
            title="Financials">

            <Label text="TRANSPORT AMOUNT" />

            <MoneyInput
              value={transportAmount}
              onChangeText={setTransportAmount}
            />

            <Label text="OTHER COSTS" />

            <MoneyInput
              value={otherCosts}
              onChangeText={setOtherCosts}
            />
          </Section>

          <View style={{height: 30}} />

        </ScrollView>

        {/* -------------------------------------------------- */}
        {/* BOTTOM BUTTON */}
        {/* -------------------------------------------------- */}

        <View style={styles.bottomBar}>

          <Pressable
            onPress={initializeTrip}
            style={({pressed}) => [
              styles.initializeButton,
              pressed && styles.buttonPressed,
            ]}>

            <Text style={styles.initializeText}>
              Initialize Trip
            </Text>

            <Text style={styles.arrow}>
              →
            </Text>

          </Pressable>

        </View>

      </View>
    </SafeAreaView>
  );
}

// ============================================================
// COMPONENTS
// ============================================================

function Section({icon, title, children}) {
  return (
    <View style={styles.section}>

      <View style={styles.sectionHeader}>

        <Text style={styles.sectionIcon}>
          {icon}
        </Text>

        <Text style={styles.sectionTitle}>
          {title}
        </Text>

      </View>

      {children}

    </View>
  );
}

function Label({text}) {
  return (
    <Text style={styles.label}>
      {text}
    </Text>
  );
}

function Input({
  value,
  onChangeText,
  placeholder,
  keyboardType = 'default',
  leftIcon,
}) {
  return (
    <View style={styles.inputContainer}>

      {leftIcon ? (
        <Text style={styles.inputIcon}>
          {leftIcon}
        </Text>
      ) : null}

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#89918f"
        keyboardType={keyboardType}
        style={[
          styles.input,
          leftIcon && styles.inputWithIcon,
        ]}
      />

    </View>
  );
}

function Select({
  value,
  placeholder,
  onPress,
}) {
  return (
    <Pressable
      onPress={onPress}
      style={styles.inputContainer}>

      <Text
        numberOfLines={1}
        style={[
          styles.selectText,
          !value && styles.placeholder,
        ]}>
        {value || placeholder}
      </Text>

      <Text style={styles.chevron}>
        ˅
      </Text>

    </Pressable>
  );
}

function MoneyInput({
  value,
  onChangeText,
}) {
  return (
    <View style={styles.inputContainer}>

      <TextInput
        value={value}
        onChangeText={onChangeText}
        keyboardType="decimal-pad"
        style={styles.moneyInput}
      />

      <Text style={styles.moneyValue}>
        {value || '0.00'}
      </Text>

    </View>
  );
}

function AddButton({text, onPress}) {
  return (
    <Pressable
      onPress={onPress}
      style={styles.addButton}>

      <Text style={styles.addText}>
        + {text}
      </Text>

    </Pressable>
  );
}

// ============================================================
// STYLES
// ============================================================

const styles = StyleSheet.create({

  safeArea: {
    flex: 1,
    backgroundColor: '#f7f9f8',
  },

  container: {
    flex: 1,
    backgroundColor: '#f7f9f8',
  },

  scrollContent: {
    paddingHorizontal: 32,
    paddingTop: 18,
    paddingBottom: 20,
  },

  // ----------------------------------------------------------
  // Header
  // ----------------------------------------------------------

  header: {
    marginBottom: 21,
  },

  title: {
    fontSize: 18,
    lineHeight: 23,
    fontWeight: '700',
    color: '#202725',
  },

  subtitle: {
    marginTop: 4,
    fontSize: 9,
    lineHeight: 13,
    color: '#68716f',
  },

  // ----------------------------------------------------------
  // Section
  // ----------------------------------------------------------

  section: {
    backgroundColor: '#eef2f1',
    borderRadius: 9,
    paddingHorizontal: 13,
    paddingTop: 12,
    paddingBottom: 12,
    marginBottom: 17,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 13,
  },

  sectionIcon: {
    width: 17,
    fontSize: 12,
    color: '#075c4c',
    fontWeight: '700',
  },

  sectionTitle: {
    fontSize: 11,
    lineHeight: 14,
    color: '#26302e',
    fontWeight: '700',
  },

  // ----------------------------------------------------------
  // Fields
  // ----------------------------------------------------------

  label: {
    fontSize: 7,
    lineHeight: 9,
    color: '#596360',
    fontWeight: '500',
    letterSpacing: 0.35,
    marginBottom: 4,
  },

  inputContainer: {
    height: 22,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#edf0ef',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 7,
    marginBottom: 10,
  },

  input: {
    flex: 1,
    height: 22,
    padding: 0,
    margin: 0,
    fontSize: 9,
    color: '#303735',
  },

  inputWithIcon: {
    paddingLeft: 4,
  },

  inputIcon: {
    fontSize: 12,
    color: '#687371',
    marginRight: 3,
  },

  selectText: {
    flex: 1,
    fontSize: 9,
    color: '#303735',
  },

  placeholder: {
    color: '#747d7a',
  },

  chevron: {
    fontSize: 13,
    color: '#687371',
    marginLeft: 4,
  },

  // ----------------------------------------------------------
  // Add buttons
  // ----------------------------------------------------------

  addButton: {
    alignSelf: 'flex-start',
    paddingVertical: 2,
  },

  addText: {
    color: '#00634f',
    fontSize: 8,
    fontWeight: '600',
  },

  // ----------------------------------------------------------
  // Dynamic items
  // ----------------------------------------------------------

  itemDivider: {
    height: 1,
    backgroundColor: '#dce3e1',
    marginTop: 3,
    marginBottom: 12,
  },

  // ----------------------------------------------------------
  // Money
  // ----------------------------------------------------------

  moneyInput: {
    flex: 1,
    height: 22,
    padding: 0,
    fontSize: 9,
    color: '#303735',
  },

  moneyValue: {
    fontSize: 8,
    color: '#747d7a',
  },

  // ----------------------------------------------------------
  // Bottom button
  // ----------------------------------------------------------

  bottomBar: {
    paddingHorizontal: 27,
    paddingVertical: 10,
    alignItems: 'flex-end',
    backgroundColor: '#f7f9f8',
  },

  initializeButton: {
    height: 31,
    minWidth: 113,
    paddingHorizontal: 14,
    borderRadius: 7,
    backgroundColor: '#005d4b',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  initializeText: {
    color: '#fff',
    fontSize: 9,
    fontWeight: '700',
  },

  arrow: {
    color: '#fff',
    fontSize: 15,
    marginLeft: 8,
    marginTop: -1,
  },

  buttonPressed: {
    opacity: 0.75,
  },
});