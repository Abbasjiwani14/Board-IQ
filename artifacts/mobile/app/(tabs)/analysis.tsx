import { StyleSheet, Text, View } from "react-native";

import { Card, Hero, ProgressBar, Screen, SectionTitle, Segment, Stat, TopicAnalysisRow } from "@/components/BoardIQUI";
import { subjects, topics } from "@/data/boardiq";
import { useBoardIQ } from "@/context/BoardIQContext";
import { useColors } from "@/hooks/useColors";

export default function AnalysisScreen() {
  const colors = useColors();
  const { board, classLevel, subject, exam, setSelection, roiTopics } = useBoardIQ();
  const topFive = roiTopics.slice(0, 5);
  const topMarks = topFive.reduce((sum, topic) => sum + topic.averageMarks, 0);
  const totalMarks = topics.reduce((sum, topic) => sum + topic.averageMarks, 0);

  return (
    <Screen>
      <Hero kicker="Live demo" title="CBSE Class 12 Physics war room" subtitle="See which chapters show up, how marks concentrate, and where the highest return lives." />
      <SectionTitle title="Exam selection" caption="Built for CBSE now, expandable to more boards and subjects." />
      <Segment options={["CBSE"]} value={board} onChange={(value) => setSelection({ board: value })} />
      <Segment options={["12"]} value={classLevel} onChange={(value) => setSelection({ classLevel: value })} />
      <Segment options={subjects} value={subject} onChange={(value) => setSelection({ subject: value })} />
      <Segment options={["Board Exam 2026", "Pre-board", "Final Mock"]} value={exam} onChange={(value) => setSelection({ exam: value })} />
      <View style={styles.stats}>
        <View style={styles.statCol}><Stat label="Top 5 marks share" value={`${Math.round((topMarks / totalMarks) * 100)}%`} detail="marks concentration" /></View>
        <View style={styles.statCol}><Stat label="Highest recurrence" value="10/10" detail="Electricity cluster" /></View>
      </View>
      <Card>
        <Text style={[styles.aiTitle, { color: colors.foreground }]}>Strategy recommendation</Text>
        <Text style={[styles.aiText, { color: colors.mutedForeground }]}>Do not study linearly. Start with {topFive[0]?.name}, {topFive[1]?.name}, and {topFive[2]?.name}. These combine high recurrence, high marks, and current weakness into the strongest expected marks per hour.</Text>
        {topFive.map((topic) => <ProgressBar key={topic.id} value={topic.probability} label={topic.name} right={`${topic.frequency}/10 years`} />)}
      </Card>
      <SectionTitle title="Topic pattern analysis" caption="Seeded with 10 years of mock paper intelligence across 16 Physics topics." />
      {roiTopics.map((topic) => <TopicAnalysisRow key={topic.id} topic={topic} />)}
    </Screen>
  );
}

const styles = StyleSheet.create({
  stats: { flexDirection: "row", marginHorizontal: 10 },
  statCol: { flex: 1 },
  aiTitle: { fontFamily: "Inter_700Bold", fontSize: 18 },
  aiText: { fontFamily: "Inter_500Medium", fontSize: 14, lineHeight: 21, marginTop: 8 },
});