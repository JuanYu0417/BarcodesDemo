import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import BarcodeScanner from './components/BarcodesScanner';

export default function App() {
  const [barcodeNumber, setBarcodeNumber] = useState<number | null>(null);

  function handleScan(value: number) {
    setBarcodeNumber(value);
  }

  return (
    <View style={styles.container}>
      <BarcodeScanner onScan={handleScan} />
      {barcodeNumber !== null && (
        <View style={styles.banner}>
          <Text style={styles.bannerText}>Scanned Barcode: {barcodeNumber}</Text>
        </View>
      )}
      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  banner: {
    position: 'absolute',
    alignSelf: 'center',
    bottom: 130,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    padding: 10,
    borderRadius: 5,
  },
  bannerText: {
    color: 'white',
    fontSize: 16,
  },
});