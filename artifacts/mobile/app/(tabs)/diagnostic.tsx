import { Feather } from "@expo/vector-icons";
import { useEffect, useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { ActionButton, Card, Hero, ProgressBar, Screen, SectionTitle } from "@/components/BoardIQUI";
import { diagnosticQuestions, topics } from "@/data/boardiq";
import { getTopicName, useBoardIQ } from "@/context/BoardIQContext";
import { useColors } from "@/hooks/useColors";

export default function DiagnosticScreen() {
  const colors = useColors();
  const { answers, answerQuestion, performances, roiTopics, resetDiagnostic } = useBoardIQ();
  const [seconds, setSeconds] = useState(30 * 60);

  useEffect(() => {
    const timer = setInterval(() => setSeconds((current) => Math.max(0, current - 1)), 1000);
    return () => clearInterval(timer);
  }, []);

  const answered = Object.keys(answers).length;
  const resultReady = answered >= diagnosticQuestions.length;
  const strong = useMemo(() => performances.filter((item) => item.attempted > 0 && item.accuracy >= 0.8).map((item) => getTopicName(item.topicId)), [performances]);
  const weak = roiTopics.filter((topic) => topic.weakness > 0.45).slice(0, 4);
  const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
  const secs = (seconds % 60).toString().padStart(2, "0");

  return (
    <Screen>
      <Hero kicker="30 minute diagnostic" title="Find the leaks before exam day" subtitle="Questions are topic-tagged, difficulty-tagged, and converted into a weakness map for ROI planning." />
      <Card>
        <View style={styles.timerRow}>
          <View>
            <Text style={[styles.timer, { color: colors.foreground }]}>{minutes}:{secs}</Text>
            <Text style={[styles.sub, { color: colors.mutedForeground }]}>{answered}/{diagnosticQuestions.length} answered</Text>
          </View>
          <Feather name="activity" size={28} color={colors.accent} />
        </View>
        <ProgressBar value={answered / diagnosticQuestions.length} label="Diagnostic completion" />
      </Card>
      <SectionTitle title="Diagnostic test" caption="Answer quickly. The point is to expose weak zones, not chase perfection." />
      {diagnosticQuestions.map((question, index) => {
        const selected = answers[question.id];
        return (
          <Card key={question.id}>
            <Text style={[styles.topic, { color: colors.mutedForeground }]}>{index + 1}. {getTopicName(question.topicId)} · {question.difficulty}</Text>
            <Text style={[styles.question, { color: colors.foreground }]}>{question.prompt}</Text>
            {question.options.map((option, optionIndex) => {
              const active = selected === optionIndex;
              return (
                <Pressable key={option} onPress={() => answerQuestion(question.id, optionIndex)} style={[styles.option, { borderColor: active ? colors.primary : colors.border, backgroundColor: active ? colors.secondary : colors.card }]}>
                  <Text style={[styles.optionText, { color: active ? colors.primary : colors.foreground }]}>{option}</Text>
                </Pressable>
              );
            })}
          </Card>
        );
      })}
      {resultReady ? (
        <>
          <SectionTitle title="Diagnostic results" caption="The engine now deprioritizes what you already know and lifts high-probability weak zones." />
          <Card>
            <Text style={[styles.resultTitle, { color: colors.foreground }]}>Strong topics</Text>
            <Text style={[styles.resultText, { color: colors.mutedForeground }]}>{strong.length ? strong.join(", ") : "No fully secure topics yet. Start with the ROI plan."}</Text>
            <Text style={[styles.resultTitle, { color: colors.foreground, marginTop: 16 }]}>High probability weak zones</Text>
            {weak.map((topic) => <ProgressBar key={topic.id} value={topic.weakness} label={topic.name} right={`${Math.round(topic.weakness * 100)}% weak`} />)}
          </Card>
        </>
      ) : null}
      <ActionButton label="Reset diagnostic" icon="rotate-ccw" muted onPress={resetDiagnostic} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  timerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  timer: { fontFamily: "Inter_700Bold", fontSize: 34 },
  sub: { fontFamily: "Inter_600SemiBold", fontSize: 12, marginTop: 4 },
  topic: { fontFamily: "Inter_700Bold", fontSize: 12, textTransform: "uppercase", letterSpacing: 0.8 },
  question: { fontFamily: "Inter_700Bold", fontSize: 17, lineHeight: 23, marginTop: 8, marginBottom: 12 },
  option: { borderWidth: 1, borderRadius: 16, padding: 13, marginTop: 8 },
  optionText: { fontFamily: "Inter_600SemiBold", fontSize: 14 },
  resultTitle: { fontFamily: "Inter_700Bold", fontSize: 17 },
  resultText: { fontFamily: "Inter_500Medium", fontSize: 14, lineHeight: 21, marginTop: 6 },
});