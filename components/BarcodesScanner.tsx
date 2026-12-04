

import { BarcodeScanningResult, CameraType, CameraView, useCameraPermissions } from 'expo-camera';
import { useState } from 'react';
import { Button, Linking, Pressable, StyleSheet, Text, View } from 'react-native';

type BarcodeScannerProps = {
  onScan: (value: number) => void;
};

export default function BarcodeScanner({ onScan }: BarcodeScannerProps) {
    const [facing, setFacing] = useState<CameraType>('back');
    const [permission, requestPermission] = useCameraPermissions();
    const [scanned, setScanned] = useState(false);

    if (!permission) {
        // Camera permissions are still loading.
        return <View />;
    }
    if (!permission.granted) {
        // Camera permissions are not granted yet.
        return (
            <View style={styles.container}>
                <Text style={styles.message}>
                  {permission.canAskAgain ? 'We need your permission to show the camera' : 'Permission is required to use the camera'}
                </Text>
                <Button title={permission.canAskAgain ? 'grant permission' : 'permission required'} 
                onPress={permission.canAskAgain ? requestPermission : () => Linking.openSettings()} />
            </View>
        );
    }
function toggleCameraFacing() {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
  }

function handleBarcodeScanned({ data }:  BarcodeScanningResult ) {
    if (scanned) return;
    const parsed = Number(data);
    if(Number.isNaN(parsed)) return ;
    setScanned(true);
    onScan(parsed);
  }

  return (
    <View style={styles.container}>
      <CameraView autofocus="on" style={styles.camera} facing={facing} barcodeScannerSettings = {{ barcodeTypes: ['ean13', 'ean8', 'code128'] }} 
      onBarcodeScanned={scanned ? undefined : handleBarcodeScanned} />
     {scanned && (
        <View style={styles.restBox}>
            <Button title="Tap to Scan Again" onPress={() => setScanned(false)} />
        </View>
     )} 

    <View style={styles.buttonContainer}>
        <Pressable style={styles.button} onPress={toggleCameraFacing}>
          <Text style={styles.text}>Flip Camera</Text>
        </Pressable>
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  message: {
    textAlign: 'center',
    paddingBottom: 10,
  },
  camera: {
    flex: 1,
  },
  restBox: {
    position: 'absolute',
    alignSelf: 'center',
    bottom: 140,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 64,
    width: '100%',
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#1E88E5',
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 24,
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
});
