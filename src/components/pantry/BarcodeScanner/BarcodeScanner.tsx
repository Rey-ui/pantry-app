import { CameraView, type BarcodeScanningResult } from "expo-camera";
import { useRef } from "react";
import { Button, Modal, View } from "react-native";

interface BarcodeScannerProps {
  onClose: () => void;
  onScanned: (barcode: string) => void;
}

export default function BarcodeScanner({
  onClose,
  onScanned,
}: BarcodeScannerProps) {
  const scanLocked = useRef(false);

  const handleScan = ({ data }: BarcodeScanningResult) => {
    if (scanLocked.current) return;

    scanLocked.current = true;
    onScanned(data);
  };

  return (
    <Modal visible animationType="slide" onRequestClose={onClose}>
      <View style={{ flex: 1 }}>
        <CameraView
          style={{ flex: 1 }}
          facing="back"
          barcodeScannerSettings={{
            barcodeTypes: ["ean13", "ean8", "upc_a"],
          }}
          onBarcodeScanned={handleScan}
        />

        <Button title="Close" onPress={onClose} />
      </View>
    </Modal>
  );
}
