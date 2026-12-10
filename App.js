import { useState } from "react";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView, StyleSheet } from "react-native";
import ScannerScreen from "./src/screens/ScannerScreen";
import ResultScreen from "./src/screens/ResultScreen";

export default function App() {
  const [result, setResult] = useState(null);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      {result ? (
        <ResultScreen
          product={result.product}
          findings={result.findings}
          onScanAgain={() => setResult(null)}
        />
      ) : (
        <ScannerScreen onResult={setResult} />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0F172A" },
});
