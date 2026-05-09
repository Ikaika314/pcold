import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { ExternalLink } from '@/components/external-link';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Collapsible } from '@/components/ui/collapsible';

export default function ResearchScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#F3E8D1', dark: '#3B2A18' }}
      headerImage={
        <View style={styles.heroGraphic}>
          <Image
            source={{
              uri: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'><rect x='20' y='20' width='80' height='80' rx='20' fill='%23fff'/><path d='M40 40h40v12H40zM42 60h36v10H42zM44 76h32v8H44z' fill='%233B2A18'/><circle cx='80' cy='90' r='6' fill='%23fff'/></svg>"
            }}
            style={styles.headerImage}
          />
          <ThemedText type="title" style={styles.heroTitle}>
            Research & Design
          </ThemedText>
        </View>
      }>
      <ThemedView style={styles.section}>
        <ThemedText type="subtitle">Clinical challenge</ThemedText>
        <ThemedText>
          Delays in delivering non-opioid oral medications such as acetaminophen worsen postoperative pain,
          increase opioid use, and consume nursing resources.
        </ThemedText>
      </ThemedView>
      <Collapsible title="How P-COLD works">
        <ThemedText>
          P-COLD is a bedside housing that secures a standard PCA pump and delivers measured liquid doses
          into a cup when the patient presses a PCA-style remote button. The system preserves programmed safety
          limits and prevents unauthorized access.
        </ThemedText>
      </Collapsible>
      <Collapsible title="Device design highlights">
        <ThemedText type="defaultSemiBold">Modular components</ThemedText>
        <ThemedText>• Base unit with attachment points</ThemedText>
        <ThemedText>• Reinforced lid with cup recess and remote holder</ThemedText>
        <ThemedText>• Pump cover with transparent display window</ThemedText>
        <ThemedText>• Tube stand for precise stream alignment</ThemedText>
      </Collapsible>
      <Collapsible title="Validation and usability">
        <ThemedText>
          Bench tests showed dose accuracy within ±5% across repeated doses. Simulated use by volunteers and staff
          confirmed intuitive operation and rapid setup.
        </ThemedText>
      </Collapsible>
      <Collapsible title="Clinical workflow">
        <ThemedText>
          Pharmacy prepares medication and programs the PCA pump. Nurses scan a QR code for setup instructions.
          Patients request doses themselves while nurses monitor and verify each event.
        </ThemedText>
      </Collapsible>
      <Collapsible title="Future directions">
        <ThemedText>
          Ongoing pilot studies are evaluating patient experience, nurse workload, and medication timeliness. Future
          work includes EHR integration, automated dose logging, and broader medication support.
        </ThemedText>
      </Collapsible>
      <ThemedView style={styles.footer}>
        <ThemedText type="subtitle">Published study</ThemedText>
        <ExternalLink href="https://doi.org/10.2147/MDER.S582446">
          <ThemedText type="link">Medical Devices: Evidence and Research, 2026</ThemedText>
        </ExternalLink>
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
  headerImage: {
    width: 96,
    height: 96,
    marginBottom: 12,
  },
  section: {
    gap: 10,
  },
  footer: {
    gap: 8,
    marginTop: 12,
  },
});
