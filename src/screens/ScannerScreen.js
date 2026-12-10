import { CameraView, useCameraPermissions } from "expo-camera";
import { useState, useRef } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";
import { fetchProduct } from "../utils/api";
import { analyzeIngredients } from "../utils/analyzeIngredients";

export default function ScannerScreen({ onResult }) {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanning, setScanning] = useState(true);
  const [loading, setLoading] = useState(false);
  const lastScanned = useRef(null);

  if (!permission) return <View style={styles.container} />;

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.permissionText}>
          Camera access is needed to scan barcodes.
        </Text>
        <TouchableOpacity style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  async function handleBarcode({ data }) {
    if (!scanning || loading || data === lastScanned.current) return;
    lastScanned.current = data;
    setScanning(false);
    setLoading(true);

    try {
      const product = await fetchProduct(data);
      if (!product) {
        Alert.alert(
          "Product not found",
          "This product is not in the Open Food Facts database yet.",
          [{ text: "Scan again", onPress: resetScanner }]
        );
        return;
      }
      const findings = analyzeIngredients(product.ingredientsText);
      onResult({ product, findings });
    } catch (e) {
      Alert.alert("Error", "Could not fetch product data. Check your connection.", [
        { text: "Retry", onPress: resetScanner },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function resetScanner() {
    lastScanned.current = null;
    setScanning(true);
    setLoading(false);
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={StyleSheet.absoluteFillObject}
        barcodeScannerSettings={{ barcodeTypes: ["ean13", "ean8", "upc_a", "upc_e", "code128", "code39"] }}
        onBarcodeScanned={handleBarcode}
      />
      <View style={styles.overlay}>
        <Text style={styles.hint}>Point at a product barcode</Text>
        <View style={styles.frame} />
        {loading && (
          <View style={styles.loadingBox}>
            <ActivityIndicator color="#fff" />
            <Text style={styles.loadingText}>Looking up product…</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
  },
  overlay: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  hint: {
    color: "#fff",
    fontSize: 16,
    marginBottom: 24,
    backgroundColor: "rgba(0,0,0,0.5)",
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 8,
  },
  frame: {
    width: 260,
    height: 160,
    borderWidth: 2,
    borderColor: "#4ADE80",
    borderRadius: 12,
  },
  loadingBox: {
    marginTop: 32,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },
  loadingText: { color: "#fff", fontSize: 15 },
  permissionText: {
    color: "#fff",
    fontSize: 16,
    textAlign: "center",
    marginHorizontal: 32,
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#4ADE80",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
  },
  buttonText: { color: "#000", fontWeight: "bold", fontSize: 16 },
});
