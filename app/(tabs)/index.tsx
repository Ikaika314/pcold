import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const features = [
  'Patient-controlled liquid dosing',
  'Non-controlled medication support',
  'Tamper-resistant bedside housing',
  'Clinical workflow integration',
];

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D7F4FB', dark: '#17333F' }}
      headerImage={
        <View style={styles.heroGraphic}>
          <View style={styles.headerImages}>
            <Image
              source={{
                uri: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'><circle cx='30' cy='60' r='18' fill='%23fff'/><circle cx='90' cy='30' r='16' fill='%23fff'/><circle cx='90' cy='90' r='16' fill='%23fff'/><line x1='44' y1='60' x2='74' y2='36' stroke='%23fff' stroke-width='8' stroke-linecap='round'/><line x1='44' y1='60' x2='74' y2='84' stroke='%23fff' stroke-width='8' stroke-linecap='round'/></svg>"
              }}
              style={styles.headerImage}
            />
            <Image
              source={{
                uri: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'><path d='M36 20h12v16a6 6 0 0 0 6 6h12a6 6 0 0 0 6-6V20h12a4 4 0 0 1 4 4v12a24 24 0 0 1 -8 18l-20 22v16h-8V76L48 54a24 24 0 0 1 -8-18V24a4 4 0 0 1 4-4z' fill='%23fff'/><circle cx='78' cy='28' r='5' fill='%23fff'/></svg>"
              }}
              style={styles.headerImage}
            />
          </View>
          <ThemedText type="title" style={styles.heroTitle}>
            P-COLD
          </ThemedText>
          <ThemedText type="subtitle" style={styles.heroSubtitle}>
            Patient-Controlled Oral Liquid Dispenser
          </ThemedText>
        </View>
      }>
      <ThemedView style={styles.section}>
        <ThemedText type="subtitle">A novel bedside medication system</ThemedText>
        <ThemedText>
          The P-COLD app shares the research, design, and clinical workflow for a device that turns a
          standard PCA pump into a secure oral liquid medication dispenser for non-controlled drugs.
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.section}>
        <ThemedText type="subtitle">Why it matters</ThemedText>
        <ThemedText>
          Inpatients often wait for nurses to deliver oral acetaminophen and other non-opioid medicines.
          P-COLD empowers patients, reduces delays, and protects nursing resources.
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.section}>
        <ThemedText type="subtitle">Key benefits</ThemedText>
        {features.map((item) => (
          <ThemedText key={item} style={styles.bulletPoint}>
            • {item}
          </ThemedText>
        ))}
      </ThemedView>
      <ThemedView style={styles.actionContainer}>
        <Link href="/explore">
          <TouchableOpacity style={styles.actionButton} activeOpacity={0.8}>
            <ThemedText type="defaultSemiBold" style={styles.actionText}>
              Read research and workflow details
            </ThemedText>
          </TouchableOpacity>
        </Link>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  heroGraphic: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    gap: 10,
    paddingTop: 24,
  },
  heroTitle: {
    color: '#fff',
    textAlign: 'center',
  },
  heroSubtitle: {
    color: '#E6F5FC',
    textAlign: 'center',
    fontSize: 18,
  },
  headerImages: {
    flexDirection: 'row',
    gap: 14,
    marginBottom: 12,
  },
  headerImage: {
    width: 84,
    height: 84,
  },
  section: {
    gap: 10,
  },
  bulletPoint: {
    marginTop: 4,
  },
  actionContainer: {
    alignItems: 'center',
    marginTop: 8,
  },
  actionButton: {
    backgroundColor: '#0a7ea4',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 14,
  },
  actionText: {
    color: '#fff',
    textAlign: 'center',
  },
});
