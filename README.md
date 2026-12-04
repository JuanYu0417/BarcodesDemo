# Barcodes
## Install libraries
```bash
npx expo install expo-camera
```
## Configuration in app config
```tsx
{
  "expo": {
    "plugins": [
      [
        "expo-camera",
        {
          "cameraPermission": "Allow $(PRODUCT_NAME) to access your camera",
          "microphonePermission": "Allow $(PRODUCT_NAME) to access your microphone",
          "recordAudioAndroid": true,
          "barcodeScannerEnabled": true
        }
      ]
    ]
  }
}
```
## Tips
**CameraView** defaults to **autofocus="off"** on iOS. Add :
```tsx
<CameraView autofocus="on" ... />
```