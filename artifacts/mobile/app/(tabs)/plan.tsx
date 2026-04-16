import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { Card, Hero, ProgressBar, Screen, SectionTitle, Segment, Stat } from "@/components/BoardIQUI";
import { useBoardIQ } from "@/context/BoardIQContext";
import { useColors } from "@/hooks/useColors";

export default function PlanScreen() {
  const colors = useColors();
  const { plan7, plan14, plan30, roiTopics } = useBoardIQ();
  const [range, setRange] = useState("30 days");
  const plan = range === "7 days" ? plan7 : range === "14 days" ? plan14 : plan30;
  const top = roiTopics[0];

  return (
    <Screen>
      <Hero kicker="ROI planner" title="Maximize marks per hour" subtitle="The plan ranks topics by probability, marks, weakness, difficulty, and time required to improve." />
      <Segment options={["7 days", "14 days", "30 days"]} value={range} onChange={setRange} />
      <View style={styles.stats}>
        <View style={styles.statCol}><Stat label="Best topic now" value={top.name.split(" ")[0]} detail={`+${top.expectedGain.toFixed(1)} marks expected`} /></View>
        <View style={styles.statCol}><Stat label="Return rate" value={`+${top.roi.toFixed(1)}`} detail="marks per hour" /></View>
      </View>
      <SectionTitle title="Top ROI chapters" caption="Weak but likely topics rise. Strong or low-frequency topics drop." />
      {roiTopics.slice(0, 6).map((topic) => (
        <Card key={topic.id}>
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.title, { color: colors.foreground }]}>{topic.name}</Text>
              <Text style={[styles.reason, { color: colors.mutedForeground }]}>{topic.improveHours} study hours = expected +{topic.expectedGain.toFixed(1)} marks</Text>
            </View>
            <Text style={[styles.roi, { color: colors.accent }]}>+{topic.roi.toFixed(1)}/hr</Text>
          </View>
          <ProgressBar value={topic.weakness} label="Personal weakness" right={`${Math.round(topic.weakness * 100)}%`} />
          <Text style={[styles.reason, { color: colors.mutedForeground }]}>{topic.reason} That makes it a high-return use of your next study block.</Text>
        </Card>
      ))}
      <SectionTitle title={`${range} study strategy`} caption="Includes revision slots, mock days, recovery buffers, and practice style." />
      {plan.map((day) => (
        <Card key={day.day} compact>
          <View style={styles.row}>
            <View style={[styles.dayBadge, { backgroundColor: day.isMock ? colors.primary : colors.secondary }]}>
              <Text style={[styles.dayText, { color: day.isMock ? colors.primaryForeground : colors.secondaryForeground }]}>D{day.day}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.title, { color: colors.foreground }]}>{day.topicName}</Text>
              <Text style={[styles.reason, { color: colors.mutedForeground }]}>{day.task} · {day.hours}h · {day.practice}</Text>
              <Text style={[styles.why, { color: colors.mutedForeground }]}>{day.reason}</Text>
            </View>
          </View>
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  stats: { flexDirection: "row", marginHorizontal: 10 },
  statCol: { flex: 1 },
  row: { flexDirection: "row", gap: 12, alignItems: "center" },
  title: { fontFamily: "Inter_700Bold", fontSize: 16 },
  reason: { fontFamily: "Inter_500Medium", fontSize: 13, lineHeight: 19, marginTop: 4 },
  roi: { fontFamily: "Inter_700Bold", fontSize: 20 },
  dayBadge: { width: 46, height: 46, borderRadius: 16, alignItems: "center", justifyContent: "center" },
  dayText: { fontFamily: "Inter_700Bold", fontSize: 13 },
  why: { fontFamily: "Inter_500Medium", fontSize: 12, lineHeight: 17, marginTop: 7 },
});