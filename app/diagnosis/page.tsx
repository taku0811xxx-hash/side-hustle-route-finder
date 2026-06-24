"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Compass, ChevronLeft, ChevronRight } from "lucide-react";
import { STEPS } from "@/lib/steps";
import { Answers } from "@/lib/types";
import { scoreGenres } from "@/lib/scoring";
import { saveDiagnosis } from "@/lib/diagnosisStore";
import { useAuthUser } from "@/lib/useAuthUser";
import OptionButton from "@/components/OptionButton";
import StepProgress from "@/components/StepProgress";

export default function DiagnosisPage() {
  const router = useRouter();
  const { uid } = useAuthUser();
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({ skills: [] });
  const [submitting, setSubmitting] = useState(false);

  const currentStep = STEPS[stepIndex];

  const setAnswer = (field: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [field]: value }));
  };

  const toggleMulti = (field: string, option: string) => {
    setAnswers((prev) => {
      const current = (prev as any)[field] || [];
      const next = current.includes(option)
        ? current.filter((o: string) => o !== option)
        : [...current, option];
      return { ...prev, [field]: next };
    });
  };

  const isStepComplete = currentStep.questions.every((q) => {
    if (q.type === "multi") return true;
    return Boolean((answers as any)[q.field]);
  });

  const handleNext = async () => {
    if (stepIndex < STEPS.length - 1) {
      setStepIndex((i) => i + 1);
      return;
    }

    setSubmitting(true);
    try {
      const { top, summary } = scoreGenres(answers);
      if (uid) {
        await saveDiagnosis(uid, answers, top, summary);
      }
      router.push("/results");
    } finally {
      setSubmitting(false);
    }
  };

  const handleBack = () => {
    if (stepIndex > 0) setStepIndex((i) => i - 1);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-route-amber/15 border border-route-amber/30">
          <Compass size={18} className="text-route-amber" />
        </div>
        <div>
          <div className="font-display text-lg font-bold tracking-tight text-ui-primary">副業ルートマップ</div>
          <div className="text-xs text-ui-faint">今のあなたから、はじめの一歩までをルート表示</div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-8">
        <div className="hidden sm:block">
          <StepProgress currentStep={stepIndex} />
        </div>

        <div className="flex sm:hidden gap-2 mb-2">
          {STEPS.map((s, i) => (
            <div
              key={s.id}
              className={`h-1 flex-1 rounded-full ${i <= stepIndex ? "bg-route-amber" : "bg-paper-border"}`}
            />
          ))}
        </div>

        <div className="flex flex-col gap-7">
          <div>
            <div className="font-mono text-xs tracking-widest mb-1 text-route-amber">
              STEP {String(stepIndex + 1).padStart(2, "0")} / {String(STEPS.length).padStart(2, "0")}
            </div>
            <div className="font-display text-xl font-bold text-ui-primary">{currentStep.label}</div>
          </div>

          {currentStep.questions.map((q) => (
            <div key={q.field}>
              <div className="text-sm mb-3 text-ui-secondary">{q.label}</div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {q.options.map((opt) => {
                  const active =
                    q.type === "multi"
                      ? ((answers as any)[q.field] || []).includes(opt)
                      : (answers as any)[q.field] === opt;
                  return (
                    <OptionButton
                      key={opt}
                      active={active}
                      onClick={() => (q.type === "multi" ? toggleMulti(q.field, opt) : setAnswer(q.field, opt))}
                    >
                      {opt}
                    </OptionButton>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="flex items-center justify-between mt-2">
            <button
              onClick={handleBack}
              disabled={stepIndex === 0}
              type="button"
              className={`flex items-center gap-1 text-sm px-4 py-2 rounded-lg ${
                stepIndex === 0 ? "text-paper-muted cursor-default" : "text-ui-muted cursor-pointer"
              }`}
            >
              <ChevronLeft size={16} />
              戻る
            </button>
            <button
              onClick={handleNext}
              disabled={!isStepComplete || submitting}
              type="button"
              className="flex items-center gap-1 text-sm font-semibold px-5 py-2.5 rounded-full bg-route-amber text-white shadow-soft hover:bg-route-amber/90 transition-colors disabled:opacity-35"
            >
              {stepIndex === STEPS.length - 1 ? (submitting ? "診断中..." : "診断する") : "次へ"}
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
