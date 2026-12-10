import {
  ScrollView,
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function ResultScreen({ product, findings, onScanAgain }) {
  const safe = findings.length === 0;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Product header */}
      <View style={styles.productCard}>
        {product.image && (
          <Image source={{ uri: product.image }} style={styles.productImage} />
        )}
        <Text style={styles.productName}>{product.name}</Text>
        {product.brand ? (
          <Text style={styles.productBrand}>{product.brand}</Text>
        ) : null}
        <Text style={styles.barcode}>#{product.barcode}</Text>
      </View>

      {/* Overall verdict */}
      <View style={[styles.verdict, safe ? styles.verdictSafe : styles.verdictDanger]}>
        <Text style={styles.verdictIcon}>{safe ? "✅" : "⚠️"}</Text>
        <Text style={styles.verdictText}>
          {safe
            ? "No known allergens found in ingredients"
            : `${findings.length} allergen${findings.length > 1 ? "s" : ""} detected in ingredients`}
        </Text>
      </View>

      {/* Allergen findings */}
      {findings.map((finding) => (
        <View key={finding.allergenId} style={styles.allergenCard}>
          <View style={[styles.allergenHeader, { borderLeftColor: finding.color }]}>
            <Text style={styles.allergenLabel}>{finding.label}</Text>
            <View
              style={[
                styles.severityBadge,
                finding.hasDanger ? styles.badgeDanger : styles.badgeWarning,
              ]}
            >
              <Text style={styles.severityText}>
                {finding.hasDanger ? "CONTAINS" : "MAY CONTAIN"}
              </Text>
            </View>
          </View>
          {finding.matches.map((match, i) => (
            <View key={i} style={styles.matchRow}>
              <Text style={styles.matchDot}>
                {match.severity === "danger" ? "●" : "○"}
              </Text>
              <Text style={styles.matchLabel}>{match.label}</Text>
            </View>
          ))}
        </View>
      ))}

      {/* Ingredients text */}
      {product.ingredientsText ? (
        <View style={styles.ingredientsBox}>
          <Text style={styles.ingredientsTitle}>Full ingredient list</Text>
          <Text style={styles.ingredientsText}>{product.ingredientsText}</Text>
        </View>
      ) : (
        <View style={styles.ingredientsBox}>
          <Text style={styles.ingredientsTitle}>Ingredients</Text>
          <Text style={styles.noIngredients}>
            No ingredient text available for this product.
          </Text>
        </View>
      )}

      {/* Disclaimer */}
      <Text style={styles.disclaimer}>
        ⚠️ This app reads ingredient lists from Open Food Facts, an open community
        database. Always verify with the physical product label. Manufacturing
        processes may change.
      </Text>

      <TouchableOpacity style={styles.scanButton} onPress={onScanAgain}>
        <Text style={styles.scanButtonText}>Scan another product</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0F172A" },
  content: { padding: 16, paddingBottom: 40 },
  productCard: {
    backgroundColor: "#1E293B",
    borderRadius: 14,
    padding: 16,
    alignItems: "center",
    marginBottom: 16,
  },
  productImage: {
    width: 120,
    height: 120,
    borderRadius: 10,
    marginBottom: 12,
    resizeMode: "contain",
  },
  productName: {
    color: "#F1F5F9",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
  productBrand: { color: "#94A3B8", fontSize: 14, marginTop: 4 },
  barcode: { color: "#475569", fontSize: 12, marginTop: 4 },
  verdict: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
  },
  verdictSafe: { backgroundColor: "#14532D" },
  verdictDanger: { backgroundColor: "#7F1D1D" },
  verdictIcon: { fontSize: 22 },
  verdictText: { color: "#fff", fontSize: 15, fontWeight: "600", flex: 1 },
  allergenCard: {
    backgroundColor: "#1E293B",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  allergenHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderLeftWidth: 4,
    paddingLeft: 10,
    marginBottom: 10,
  },
  allergenLabel: { color: "#F1F5F9", fontSize: 16, fontWeight: "bold" },
  severityBadge: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 6 },
  badgeDanger: { backgroundColor: "#DC2626" },
  badgeWarning: { backgroundColor: "#D97706" },
  severityText: { color: "#fff", fontSize: 11, fontWeight: "bold" },
  matchRow: { flexDirection: "row", alignItems: "flex-start", gap: 8, marginBottom: 4 },
  matchDot: { color: "#94A3B8", fontSize: 12, marginTop: 2 },
  matchLabel: { color: "#CBD5E1", fontSize: 14, flex: 1 },
  ingredientsBox: {
    backgroundColor: "#1E293B",
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
  },
  ingredientsTitle: {
    color: "#64748B",
    fontSize: 12,
    fontWeight: "bold",
    textTransform: "uppercase",
    marginBottom: 8,
  },
  ingredientsText: { color: "#94A3B8", fontSize: 13, lineHeight: 20 },
  noIngredients: { color: "#475569", fontSize: 13, fontStyle: "italic" },
  disclaimer: {
    color: "#475569",
    fontSize: 12,
    lineHeight: 18,
    marginBottom: 24,
    textAlign: "center",
  },
  scanButton: {
    backgroundColor: "#4ADE80",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
  },
  scanButtonText: { color: "#000", fontWeight: "bold", fontSize: 16 },
});
