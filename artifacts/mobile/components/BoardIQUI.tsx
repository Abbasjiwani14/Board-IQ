import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Topic } from "@/data/boardiq";
import { useColors } from "@/hooks/useColors";

export function Screen({ children }: { children: React.ReactNode }) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.screen, { backgroundColor: colors.background, paddingTop: Platform.OS === "web" ? 67 : Math.max(12, insets.top) }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: Platform.OS === "web" ? 118 : 104 }}>
        {children}
      </ScrollView>
    </View>
  );
}

export function Hero({ kicker, title, subtitle }: { kicker: string; title: string; subtitle: string }) {
  const colors = useColors();
  return (
    <View style={[styles.hero, { backgroundColor: colors.primary }]}>
      <Text style={[styles.kicker, { color: colors.primaryForeground }]}>{kicker}</Text>
      <Text style={[styles.heroTitle, { color: colors.primaryForeground }]}>{title}</Text>
      <Text style={[styles.heroSubtitle, { color: colors.primaryForeground }]}>{subtitle}</Text>
    </View>
  );
}

export function Card({ children, compact = false }: { children: React.ReactNode; compact?: boolean }) {
  const colors = useColors();
  return <View style={[styles.card, compact && styles.compactCard, { backgroundColor: colors.card, borderColor: colors.border, borderRadius: colors.radius + 10 }]}>{children}</View>;
}

export function Stat({ label, value, detail }: { label: string; value: string; detail: string }) {
  const colors = useColors();
  return (
    <Card compact>
      <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>{label}</Text>
      <Text style={[styles.statValue, { color: colors.foreground }]}>{value}</Text>
      <Text style={[styles.statDetail, { color: colors.mutedForeground }]}>{detail}</Text>
    </Card>
  );
}

export function ActionButton({ label, icon, onPress, muted = false }: { label: string; icon: keyof typeof Feather.glyphMap; onPress: () => void; muted?: boolean }) {
  const colors = useColors();
  return (
    <Pressable
      testID={`button-${label}`}
      onPress={() => {
        Haptics.selectionAsync().catch(() => {});
        onPress();
      }}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: muted ? colors.secondary : colors.primary, opacity: pressed ? 0.8 : 1, borderRadius: colors.radius + 12 },
      ]}
    >
      <Feather name={icon} size={18} color={muted ? colors.secondaryForeground : colors.primaryForeground} />
      <Text style={[styles.buttonText, { color: muted ? colors.secondaryForeground : colors.primaryForeground }]}>{label}</Text>
    </Pressable>
  );
}

export function Segment({ options, value, onChange }: { options: string[]; value: string; onChange: (value: string) => void }) {
  const colors = useColors();
  return (
    <View style={[styles.segment, { backgroundColor: colors.secondary, borderRadius: colors.radius + 12 }]}>
      {options.map((option) => {
        const active = option === value;
        return (
          <Pressable key={option} onPress={() => onChange(option)} style={[styles.segmentItem, active && { backgroundColor: colors.primary, borderRadius: colors.radius + 8 }]}>
            <Text style={[styles.segmentText, { color: active ? colors.primaryForeground : colors.mutedForeground }]}>{option}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function ProgressBar({ value, label, right }: { value: number; label: string; right?: string }) {
  const colors = useColors();
  return (
    <View style={styles.progressWrap}>
      <View style={styles.rowBetween}>
        <Text style={[styles.progressLabel, { color: colors.foreground }]}>{label}</Text>
        <Text style={[styles.progressRight, { color: colors.mutedForeground }]}>{right ?? `${Math.round(value * 100)}%`}</Text>
      </View>
      <View style={[styles.track, { backgroundColor: colors.muted }]}>
        <View style={[styles.fill, { width: `${Math.min(100, Math.max(4, value * 100))}%`, backgroundColor: colors.accent }]} />
      </View>
    </View>
  );
}

export function TopicAnalysisRow({ topic }: { topic: Topic & { priority: string; roi?: number; expectedGain?: number; readiness?: number } }) {
  const colors = useColors();
  return (
    <Card compact>
      <View style={styles.rowBetween}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.topicTitle, { color: colors.foreground }]}>{topic.name}</Text>
          <Text style={[styles.topicMeta, { color: colors.mutedForeground }]}>{topic.frequency}/10 years · {topic.averageMarks} avg marks · {topic.trend}</Text>
        </View>
        <View style={[styles.badge, { backgroundColor: colors.accent }]}>
          <Text style={[styles.badgeText, { color: colors.accentForeground }]}>{topic.priority}</Text>
        </View>
      </View>
      <ProgressBar value={topic.frequency / 10} label="Exam probability" right={`${topic.frequency} years`} />
      {topic.roi !== undefined ? <ProgressBar value={Math.min(1, topic.roi / 5)} label="Marks gained per hour" right={`+${topic.roi.toFixed(1)}/hr`} /> : null}
      <Text style={[styles.pattern, { color: colors.mutedForeground }]}>{topic.pattern}</Text>
    </Card>
  );
}

export function SectionTitle({ title, caption }: { title: string; caption?: string }) {
  const colors = useColors();
  return (
    <View style={styles.sectionTitle}>
      <Text style={[styles.sectionText, { color: colors.foreground }]}>{title}</Text>
      {caption ? <Text style={[styles.caption, { color: colors.mutedForeground }]}>{caption}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  hero: { margin: 16, padding: 22, borderRadius: 28, overflow: "hidden" },
  kicker: { fontFamily: "Inter_700Bold", fontSize: 12, letterSpacing: 1.4, opacity: 0.8, textTransform: "uppercase" },
  heroTitle: { fontFamily: "Inter_700Bold", fontSize: 38, lineHeight: 40, marginTop: 16 },
  heroSubtitle: { fontFamily: "Inter_500Medium", fontSize: 15, lineHeight: 22, marginTop: 14, opacity: 0.82 },
  card: { marginHorizontal: 16, marginBottom: 12, padding: 16, borderWidth: 1 },
  compactCard: { padding: 14 },
  statLabel: { fontFamily: "Inter_600SemiBold", fontSize: 11, textTransform: "uppercase", letterSpacing: 0.8 },
  statValue: { fontFamily: "Inter_700Bold", fontSize: 28, marginTop: 7 },
  statDetail: { fontFamily: "Inter_500Medium", fontSize: 12, marginTop: 4 },
  button: { marginHorizontal: 16, marginBottom: 10, paddingVertical: 15, paddingHorizontal: 16, alignItems: "center", justifyContent: "center", flexDirection: "row", gap: 10 },
  buttonText: { fontFamily: "Inter_700Bold", fontSize: 15 },
  segment: { marginHorizontal: 16, marginBottom: 14, padding: 4, flexDirection: "row", flexWrap: "wrap" },
  segmentItem: { paddingVertical: 9, paddingHorizontal: 12, flexGrow: 1, alignItems: "center" },
  segmentText: { fontFamily: "Inter_700Bold", fontSize: 13 },
  progressWrap: { marginTop: 12 },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 10 },
  progressLabel: { fontFamily: "Inter_600SemiBold", fontSize: 13 },
  progressRight: { fontFamily: "Inter_600SemiBold", fontSize: 12 },
  track: { height: 9, borderRadius: 999, marginTop: 8, overflow: "hidden" },
  fill: { height: "100%", borderRadius: 999 },
  topicTitle: { fontFamily: "Inter_700Bold", fontSize: 17 },
  topicMeta: { fontFamily: "Inter_500Medium", fontSize: 12, marginTop: 4 },
  badge: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999 },
  badgeText: { fontFamily: "Inter_700Bold", fontSize: 11 },
  pattern: { fontFamily: "Inter_500Medium", fontSize: 12, lineHeight: 18, marginTop: 12 },
  sectionTitle: { marginHorizontal: 16, marginTop: 12, marginBottom: 8 },
  sectionText: { fontFamily: "Inter_700Bold", fontSize: 22 },
  caption: { fontFamily: "Inter_500Medium", fontSize: 13, lineHeight: 19, marginTop: 5 },
});