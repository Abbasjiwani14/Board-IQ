import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { ActionButton, Card, Hero, ProgressBar, Screen, SectionTitle, Segment, Stat } from "@/components/BoardIQUI";
import { topics } from "@/data/boardiq";
import { getTopicName, useBoardIQ } from "@/context/BoardIQContext";
import { useColors } from "@/hooks/useColors";

export default function ProgressScreen() {
  const colors = useColors();
  const { readiness, projectedRange, weekly, addWeeklyEntry, roiTopics } = useBoardIQ();
  const [topicId, setTopicId] = useState("ray-optics");
  const latest = weekly[weekly.length - 1];
  const previous = weekly[weekly.length - 2];
  const scoreValues = [64, 71, 78, 83];
  const nextScore = scoreValues[weekly.length % scoreValues.length];

  return (
    <Screen>
      <Hero kicker="Adaptive dashboard" title="Your plan moves as you improve" subtitle="Weekly mocks and topic scores lower priorities you have fixed and keep high-weightage leaks on top." />
      <View style={styles.stats}>
        <View style={styles.statCol}><Stat label="Exam readiness" value={`${readiness}%`} detail="weighted by marks" /></View>
        <View style={styles.statCol}><Stat label="Projected range" value={projectedRange} detail="if plan is followed" /></View>
      </View>
      <Card>
        <Text style={[styles.title, { color: colors.foreground }]}>Weekly adaptation</Text>
        <Text style={[styles.text, { color: colors.mutedForeground }]}>
          {previous && latest ? `Your ${getTopicName(latest.topicId)} accuracy improved from ${Math.round(previous.accuracy * 100)}% to ${Math.round(latest.accuracy * 100)}%. Its priority has dropped.` : "Add a mock score to recalibrate your plan."}
        </Text>
        <Text style={[styles.text, { color: colors.mutedForeground }]}>You are still losing easy marks in {roiTopics[0].name}. Keep it in the top 3 for this week.</Text>
      </Card>
      <SectionTitle title="Topic readiness bars" caption="High marks topics are weighted harder than low marks theory." />
      {roiTopics.slice(0, 8).map((topic) => <ProgressBar key={topic.id} value={topic.readiness} label={topic.name} right={`${Math.round(topic.readiness * 100)}% ready`} />)}
      <SectionTitle title="Log this week" caption="Select a focus topic and add the next mock. BoardIQ will adapt immediately." />
      <Segment options={topics.slice(0, 4).map((topic) => topic.name)} value={getTopicName(topicId)} onChange={(name) => setTopicId(topics.find((topic) => topic.name === name)?.id ?? topicId)} />
      <Card>
        <Text style={[styles.title, { color: colors.foreground }]}>Mock score simulator</Text>
        <Text style={[styles.text, { color: colors.mutedForeground }]}>Next mock score: {nextScore}. Time studied: {8 + weekly.length} hours. Topic accuracy: {Math.min(91, 58 + weekly.length * 7)}%.</Text>
      </Card>
      <ActionButton label="Adapt my plan" icon="trending-up" onPress={() => addWeeklyEntry({ score: nextScore, hours: 8 + weekly.length, topicId, accuracy: Math.min(0.91, 0.58 + weekly.length * 0.07) })} />
      <SectionTitle title="Progress over time" />
      <Card>
        {weekly.map((entry) => (
          <View key={entry.week} style={styles.weekRow}>
            <Text style={[styles.week, { color: colors.foreground }]}>Week {entry.week}</Text>
            <View style={{ flex: 1 }}><ProgressBar value={entry.score / 100} label={getTopicName(entry.topicId)} right={`${entry.score} marks`} /></View>
          </View>
        ))}
      </Card>
      <SectionTitle title="Study streak" caption={`${Math.max(3, weekly.length + 2)} focused days logged. Protect the streak with one high ROI block today.`} />
      <View style={styles.streakRow}>
        {Array.from({ length: 7 }).map((_, index) => (
          <Pressable key={index} style={[styles.streakDot, { backgroundColor: index < Math.max(3, weekly.length + 2) ? colors.accent : colors.muted }]} />
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  stats: { flexDirection: "row", marginHorizontal: 10 },
  statCol: { flex: 1 },
  title: { fontFamily: "Inter_700Bold", fontSize: 18 },
  text: { fontFamily: "Inter_500Medium", fontSize: 14, lineHeight: 21, marginTop: 8 },
  weekRow: { flexDirection: "row", gap: 12, alignItems: "center" },
  week: { width: 58, fontFamily: "Inter_700Bold", fontSize: 13 },
  streakRow: { flexDirection: "row", gap: 9, marginHorizontal: 16, marginBottom: 22 },
  streakDot: { width: 38, height: 38, borderRadius: 19 },
});