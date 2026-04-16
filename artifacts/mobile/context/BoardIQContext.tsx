import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

import { StudyDay, TopicPerformance, buildStudyPlan, evaluateDiagnostic, rankRoiTopics, readinessScore, topics } from "@/data/boardiq";

type WeeklyEntry = {
  week: number;
  score: number;
  hours: number;
  topicId: string;
  accuracy: number;
};

type BoardIQState = {
  board: string;
  classLevel: string;
  subject: string;
  exam: string;
  answers: Record<string, number>;
  weekly: WeeklyEntry[];
  performances: TopicPerformance[];
  roiTopics: ReturnType<typeof rankRoiTopics>;
  plan7: StudyDay[];
  plan14: StudyDay[];
  plan30: StudyDay[];
  readiness: number;
  projectedRange: string;
  setSelection: (next: Partial<Pick<BoardIQState, "board" | "classLevel" | "subject" | "exam">>) => void;
  answerQuestion: (questionId: string, answer: number) => void;
  resetDiagnostic: () => void;
  addWeeklyEntry: (entry: Omit<WeeklyEntry, "week">) => void;
};

const storageKey = "boardiq-state-v1";

const BoardIQContext = createContext<BoardIQState | null>(null);

export function BoardIQProvider({ children }: { children: React.ReactNode }) {
  const [board, setBoard] = useState("CBSE");
  const [classLevel, setClassLevel] = useState("12");
  const [subject, setSubject] = useState("Physics");
  const [exam, setExam] = useState("Board Exam 2026");
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [weekly, setWeekly] = useState<WeeklyEntry[]>([
    { week: 1, score: 62, hours: 9, topicId: "electrostatics", accuracy: 0.42 },
    { week: 2, score: 71, hours: 12, topicId: "electrostatics", accuracy: 0.71 },
  ]);

  useEffect(() => {
    AsyncStorage.getItem(storageKey).then((value) => {
      if (!value) return;
      const parsed = JSON.parse(value) as Partial<BoardIQState> & { weekly?: WeeklyEntry[] };
      setBoard(parsed.board ?? "CBSE");
      setClassLevel(parsed.classLevel ?? "12");
      setSubject(parsed.subject ?? "Physics");
      setExam(parsed.exam ?? "Board Exam 2026");
      setAnswers(parsed.answers ?? {});
      setWeekly(parsed.weekly ?? []);
    }).catch(() => {});
  }, []);

  useEffect(() => {
    AsyncStorage.setItem(storageKey, JSON.stringify({ board, classLevel, subject, exam, answers, weekly })).catch(() => {});
  }, [board, classLevel, subject, exam, answers, weekly]);

  const performances = useMemo(() => evaluateDiagnostic(answers), [answers]);

  const scoreBoost = useMemo(() => {
    return weekly.reduce<Record<string, number>>((acc, entry) => {
      acc[entry.topicId] = Math.max(acc[entry.topicId] ?? 0, Math.max(0, entry.accuracy - 0.5) * 0.5);
      return acc;
    }, {});
  }, [weekly]);

  const roiTopics = useMemo(() => rankRoiTopics(performances, scoreBoost), [performances, scoreBoost]);
  const readiness = useMemo(() => readinessScore(roiTopics), [roiTopics]);
  const plan7 = useMemo(() => buildStudyPlan(7, roiTopics), [roiTopics]);
  const plan14 = useMemo(() => buildStudyPlan(14, roiTopics), [roiTopics]);
  const plan30 = useMemo(() => buildStudyPlan(30, roiTopics), [roiTopics]);
  const projectedRange = `${Math.max(52, readiness - 7)}-${Math.min(96, readiness + 11)}`;

  const value: BoardIQState = {
    board,
    classLevel,
    subject,
    exam,
    answers,
    weekly,
    performances,
    roiTopics,
    plan7,
    plan14,
    plan30,
    readiness,
    projectedRange,
    setSelection: (next) => {
      setBoard(next.board ?? board);
      setClassLevel(next.classLevel ?? classLevel);
      setSubject(next.subject ?? subject);
      setExam(next.exam ?? exam);
    },
    answerQuestion: (questionId, answer) => setAnswers((current) => ({ ...current, [questionId]: answer })),
    resetDiagnostic: () => setAnswers({}),
    addWeeklyEntry: (entry) => setWeekly((current) => [...current, { ...entry, week: current.length + 1 }]),
  };

  return <BoardIQContext.Provider value={value}>{children}</BoardIQContext.Provider>;
}

export function useBoardIQ() {
  const value = useContext(BoardIQContext);
  if (!value) throw new Error("useBoardIQ must be used inside BoardIQProvider");
  return value;
}

export function getTopicName(topicId: string) {
  return topics.find((topic) => topic.id === topicId)?.name ?? "Topic";
}