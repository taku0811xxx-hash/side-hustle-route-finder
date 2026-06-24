import { STEPS } from "@/lib/steps";

type Props = {
  currentStep: number;
};

export default function StepProgress({ currentStep }: Props) {
  return (
    <div className="flex flex-col">
      {STEPS.map((step, i) => {
        const status = i < currentStep ? "done" : i === currentStep ? "active" : "upcoming";
        return (
          <div key={step.id} className="flex gap-3">
            <div className="flex flex-col items-center">
              <div
                className={`w-3 h-3 rounded-full flex-shrink-0 ${
                  status === "done"
                    ? "bg-route-teal"
                    : status === "active"
                    ? "bg-route-amber ring-4 ring-route-amber/20"
                    : "border-2 border-paper-muted bg-transparent"
                }`}
              />
              {i < STEPS.length - 1 && (
                <div
                  className={`w-px flex-1 min-h-[32px] ${
                    status === "done" ? "bg-route-teal" : "bg-paper-border"
                  }`}
                />
              )}
            </div>
            <div className="pb-8">
              <div className="text-xs font-mono tracking-widest text-ui-faint">
                STEP {String(i + 1).padStart(2, "0")}
              </div>
              <div
                className={`text-sm mt-0.5 ${
                  status === "upcoming" ? "text-ui-faint" : "text-ui-primary"
                } ${status === "active" ? "font-semibold" : ""}`}
              >
                {step.label}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
