export type Priority = "Very High" | "High" | "Medium" | "Low";

export type Topic = {
  id: string;
  name: string;
  unit: string;
  frequency: number;
  averageMarks: number;
  trend: "Rising" | "Stable" | "Falling";
  difficulty: number;
  improveHours: number;
  questionTypes: string[];
  pattern: string;
};

export type DiagnosticQuestion = {
  id: string;
  topicId: string;
  prompt: string;
  options: string[];
  answer: number;
  difficulty: "Easy" | "Medium" | "Hard";
  mistakeType: "Concept" | "Calculation" | "Careless";
};

export type TopicPerformance = {
  topicId: string;
  attempted: number;
  correct: number;
  accuracy: number;
  careless: number;
  weakness: number;
};

export type RoiTopic = Topic & {
  priority: Priority;
  probability: number;
  readiness: number;
  weakness: number;
  roi: number;
  expectedGain: number;
  reason: string;
};

export type StudyDay = {
  day: number;
  topicId: string;
  topicName: string;
  hours: number;
  task: string;
  practice: string;
  reason: string;
  isMock: boolean;
};

export const subjects = ["Physics", "Chemistry", "Maths", "Biology"];

export const topics: Topic[] = [
  { id: "ray-optics", name: "Ray Optics", unit: "Optics", frequency: 9, averageMarks: 14, trend: "Rising", difficulty: 7, improveHours: 5, questionTypes: ["Numericals", "Ray diagrams", "Theory"], pattern: "Lens formula and prism deviations repeat in alternating years." },
  { id: "wave-optics", name: "Wave Optics", unit: "Optics", frequency: 8, averageMarks: 9, trend: "Stable", difficulty: 6, improveHours: 4, questionTypes: ["Derivations", "Interference", "Theory"], pattern: "Young double slit and diffraction comparisons recur frequently." },
  { id: "electrostatics", name: "Electrostatics", unit: "Electricity", frequency: 10, averageMarks: 12, trend: "Stable", difficulty: 8, improveHours: 6, questionTypes: ["Numericals", "Graphs", "Concept"], pattern: "Potential, field, and Gauss law appear almost every year." },
  { id: "current-electricity", name: "Current Electricity", unit: "Electricity", frequency: 9, averageMarks: 11, trend: "Rising", difficulty: 6, improveHours: 5, questionTypes: ["Circuit numericals", "Graphs"], pattern: "Meter bridge and Kirchhoff law questions rotate every 2 years." },
  { id: "magnetism", name: "Moving Charges and Magnetism", unit: "Magnetism", frequency: 8, averageMarks: 8, trend: "Stable", difficulty: 7, improveHours: 5, questionTypes: ["Force numericals", "Derivations"], pattern: "Lorentz force and cyclotron concepts show high recurrence." },
  { id: "emi", name: "Electromagnetic Induction", unit: "Magnetism", frequency: 8, averageMarks: 7, trend: "Rising", difficulty: 7, improveHours: 4, questionTypes: ["Lenz law", "Numericals"], pattern: "Direction and induced emf questions are high-yield." },
  { id: "ac", name: "Alternating Current", unit: "Magnetism", frequency: 7, averageMarks: 6, trend: "Stable", difficulty: 7, improveHours: 4, questionTypes: ["Phasors", "Resonance"], pattern: "LC oscillations and power factor appear in compact marks." },
  { id: "dual-nature", name: "Dual Nature of Radiation", unit: "Modern Physics", frequency: 8, averageMarks: 6, trend: "Rising", difficulty: 4, improveHours: 3, questionTypes: ["Photoelectric effect", "Graphs"], pattern: "Photoelectric graphs are a reliable scoring pattern." },
  { id: "atoms", name: "Atoms", unit: "Modern Physics", frequency: 7, averageMarks: 5, trend: "Stable", difficulty: 4, improveHours: 3, questionTypes: ["Bohr model", "Formula use"], pattern: "Energy level numericals are quick marks when formulae are clear." },
  { id: "nuclei", name: "Nuclei", unit: "Modern Physics", frequency: 7, averageMarks: 5, trend: "Stable", difficulty: 5, improveHours: 3, questionTypes: ["Binding energy", "Decay"], pattern: "Binding energy and half-life questions repeat with changed numbers." },
  { id: "semiconductors", name: "Semiconductors", unit: "Electronics", frequency: 9, averageMarks: 7, trend: "Rising", difficulty: 4, improveHours: 3, questionTypes: ["Logic gates", "Diodes", "Theory"], pattern: "Logic gates and diode applications are high-probability short answers." },
  { id: "communication", name: "Communication Systems", unit: "Electronics", frequency: 5, averageMarks: 3, trend: "Falling", difficulty: 3, improveHours: 2, questionTypes: ["Theory"], pattern: "Low effort but lower marks; useful as a buffer topic." },
  { id: "em-waves", name: "Electromagnetic Waves", unit: "Waves", frequency: 6, averageMarks: 4, trend: "Stable", difficulty: 3, improveHours: 2, questionTypes: ["Spectrum", "Properties"], pattern: "Spectrum order and applications are easy retention wins." },
  { id: "capacitance", name: "Capacitance", unit: "Electricity", frequency: 8, averageMarks: 7, trend: "Stable", difficulty: 7, improveHours: 4, questionTypes: ["Energy", "Combinations"], pattern: "Capacitor combinations and energy storage are recurring numericals." },
  { id: "wave-current", name: "Magnetism and Matter", unit: "Magnetism", frequency: 6, averageMarks: 4, trend: "Stable", difficulty: 5, improveHours: 3, questionTypes: ["Theory", "Graphs"], pattern: "Hysteresis and magnetic properties appear in compact theory form." },
  { id: "charges-fields", name: "Electric Charges and Fields", unit: "Electricity", frequency: 10, averageMarks: 10, trend: "Stable", difficulty: 7, improveHours: 5, questionTypes: ["Field lines", "Coulomb law"], pattern: "Foundational questions create marks across multiple units." },
];

export const paperYears = Array.from({ length: 10 }, (_, index) => {
  const year = 2016 + index;
  return {
    year,
    topUnit: index % 3 === 0 ? "Optics" : index % 3 === 1 ? "Electricity" : "Modern Physics",
    marksConcentration: 54 + (index % 5) * 3,
  };
});

export const diagnosticQuestions: DiagnosticQuestion[] = [
  { id: "q1", topicId: "ray-optics", prompt: "A convex lens forms an image at twice the focal length. What is the object position?", options: ["At focus", "At twice focal length", "At infinity", "Between focus and lens"], answer: 1, difficulty: "Medium", mistakeType: "Concept" },
  { id: "q2", topicId: "electrostatics", prompt: "If distance between two point charges doubles, the electrostatic force becomes:", options: ["Double", "Half", "One-fourth", "Four times"], answer: 2, difficulty: "Easy", mistakeType: "Careless" },
  { id: "q3", topicId: "current-electricity", prompt: "In a balanced Wheatstone bridge, current through the galvanometer is:", options: ["Maximum", "Zero", "Half", "Unpredictable"], answer: 1, difficulty: "Medium", mistakeType: "Concept" },
  { id: "q4", topicId: "semiconductors", prompt: "An AND gate gives high output when:", options: ["Any input is high", "All inputs are high", "All inputs are low", "Inputs differ"], answer: 1, difficulty: "Easy", mistakeType: "Careless" },
  { id: "q5", topicId: "wave-optics", prompt: "Fringe width in YDSE is directly proportional to:", options: ["Slit separation", "Wavelength", "Screen intensity", "Source size"], answer: 1, difficulty: "Medium", mistakeType: "Calculation" },
  { id: "q6", topicId: "emi", prompt: "Lenz law is a consequence of conservation of:", options: ["Charge", "Mass", "Energy", "Momentum"], answer: 2, difficulty: "Easy", mistakeType: "Concept" },
  { id: "q7", topicId: "dual-nature", prompt: "Stopping potential depends on:", options: ["Light intensity only", "Frequency of light", "Plate area", "Distance between plates"], answer: 1, difficulty: "Medium", mistakeType: "Concept" },
  { id: "q8", topicId: "capacitance", prompt: "Energy stored in a capacitor is:", options: ["QV", "CV", "One half CV squared", "Two CV squared"], answer: 2, difficulty: "Hard", mistakeType: "Calculation" },
  { id: "q9", topicId: "nuclei", prompt: "Half-life is the time in which undecayed nuclei become:", options: ["Zero", "One-fourth", "Half", "Double"], answer: 2, difficulty: "Easy", mistakeType: "Careless" },
  { id: "q10", topicId: "magnetism", prompt: "Force on a moving charge is maximum when velocity and field are:", options: ["Parallel", "Anti-parallel", "Perpendicular", "At 30 degrees"], answer: 2, difficulty: "Medium", mistakeType: "Concept" },
];

export function getPriority(topic: Topic): Priority {
  const score = topic.frequency * 0.65 + topic.averageMarks * 0.28 - topic.difficulty * 0.12;
  if (score >= 9) return "Very High";
  if (score >= 7) return "High";
  if (score >= 5) return "Medium";
  return "Low";
}

export function evaluateDiagnostic(answers: Record<string, number>): TopicPerformance[] {
  return topics.map((topic) => {
    const topicQuestions = diagnosticQuestions.filter((question) => question.topicId === topic.id);
    const attemptedQuestions = topicQuestions.filter((question) => answers[question.id] !== undefined);
    const correct = attemptedQuestions.filter((question) => answers[question.id] === question.answer).length;
    const careless = attemptedQuestions.filter((question) => answers[question.id] !== question.answer && question.mistakeType === "Careless").length;
    const attempted = attemptedQuestions.length;
    const accuracy = attempted ? correct / attempted : 0.55;
    const weakness = Math.max(0, 1 - accuracy);
    return { topicId: topic.id, attempted, correct, accuracy, careless, weakness };
  });
}

export function rankRoiTopics(performances: TopicPerformance[], scoreBoost: Record<string, number> = {}): RoiTopic[] {
  return topics
    .map((topic) => {
      const performance = performances.find((item) => item.topicId === topic.id);
      const improvedAccuracy = Math.min(0.95, (performance?.accuracy ?? 0.52) + (scoreBoost[topic.id] ?? 0));
      const weakness = Math.max(0.08, 1 - improvedAccuracy);
      const examPower = Math.pow(topic.frequency / 10, 1.35) * topic.averageMarks;
      const weaknessLift = 0.45 + Math.pow(weakness, 1.2) * 1.75;
      const difficultyDrag = 1 + topic.difficulty / 14;
      const timeDrag = Math.pow(topic.improveHours, 0.92);
      const roi = (examPower * weaknessLift) / (timeDrag * difficultyDrag);
      const expectedGain = Math.max(0.8, roi * topic.improveHours * 0.72);
      return {
        ...topic,
        priority: getPriority(topic),
        probability: topic.frequency / 10,
        readiness: improvedAccuracy,
        weakness,
        roi,
        expectedGain,
        reason: `You are ${weakness > 0.55 ? "weak" : weakness > 0.3 ? "not fully secure" : "mostly ready"} in ${topic.name}, and it appears in ${topic.frequency} of the last 10 papers with ${topic.averageMarks} average marks.`,
      };
    })
    .sort((a, b) => b.roi - a.roi);
}

export function buildStudyPlan(days: 7 | 14 | 30, roiTopics: RoiTopic[]): StudyDay[] {
  const plan: StudyDay[] = [];
  const topTopics = roiTopics.slice(0, Math.min(10, roiTopics.length));
  for (let day = 1; day <= days; day += 1) {
    const isMock = day % 7 === 0;
    const topic = topTopics[(day - 1) % topTopics.length];
    plan.push({
      day,
      topicId: topic.id,
      topicName: topic.name,
      hours: isMock ? 2 : Math.min(3.5, Math.max(1.25, topic.improveHours / 2)),
      task: isMock ? "Mock test plus error review" : day % 5 === 0 ? "Revision sprint and formula recall" : "High ROI concept block",
      practice: isMock ? "Timed paper and topic-wise error log" : topic.questionTypes.slice(0, 2).join(" plus "),
      reason: isMock ? "Mocks recalibrate the plan and expose careless losses." : topic.reason,
      isMock,
    });
  }
  return plan;
}

export function readinessScore(roiTopics: RoiTopic[]) {
  const weighted = roiTopics.reduce((sum, topic) => sum + topic.readiness * topic.averageMarks, 0);
  const total = roiTopics.reduce((sum, topic) => sum + topic.averageMarks, 0);
  return Math.round((weighted / total) * 100);
}