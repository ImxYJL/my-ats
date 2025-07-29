import { HiringStep } from "@/types/jobDetail";

interface HiringProcessProps {
  steps: HiringStep[];
  weeks?: number;
  days?: number;
}

const DEFAULT_PERIOD = {
  weeks: 4,
  days: 3,
} as const;

const HiringProcess = ({
  steps,
  weeks = DEFAULT_PERIOD.weeks,
  days = DEFAULT_PERIOD.days,
}: HiringProcessProps) => {
  return (
    <section>
      <h2 className="text-2xl font-bold mb-4 text-gray-900">채용 프로세스</h2>
      <div className="bg-white rounded-lg">
        <div className="space-y-4">
          {steps.map((step, index) => (
            <div key={index} className="flex items-start gap-4">
              <div className="w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-base font-semibold flex-shrink-0">
                {index + 1}
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">
                  {step.title}
                </h4>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <p className="text-base text-gray-600">
            <strong>전체 채용 과정은 약 {weeks}주 정도 소요됩니다.</strong>
            <br />각 단계별 결과는 면접 후 {days}일 이내에 개별 안내드립니다.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HiringProcess;
