"use client";

import { useApplyFormState } from "@/frontend/providers/ApplyFormStateProvider";
import { Card, CardContent, CardHeader, CardTitle } from "../Card";
import { Plus, X } from "lucide-react";
import { CheckboxField, InputField, TextareaField } from "../../common/form";
import { Button } from "../../common";
import { useExperienceActions } from "@/frontend/hooks/apply/useExperienceActions";

const ExperienceCard = () => {
  const { state } = useApplyFormState();
  const { addExperience, removeExperience, updateExperience } =
    useExperienceActions();

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">경력사항</CardTitle>
          <Button
            styleType="primary"
            onClick={addExperience}
            className="flex items-center gap-1 px-3 py-2 text-sm"
          >
            <Plus className="w-4 h-4" />
            경력 추가
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {state.experiences.map((exp, index) => (
          <div
            key={exp.id}
            className="p-4 border border-gray-200 rounded-lg space-y-4"
          >
            <div className="flex items-center justify-between">
              <h4 className="font-medium text-gray-900">경력 {index + 1}</h4>
              {state.experiences.length > 1 && (
                <Button
                  onClick={() => removeExperience(exp.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <X className="w-4 h-4" />
                </Button>
              )}
            </div>

            {/* 회사명, 직책 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputField
                id={`company-${exp.id}`}
                label="회사명"
                value={exp.company}
                onChange={(e) =>
                  updateExperience(exp.id, "company", e.target.value)
                }
                errorMessage={state.experienceErrors[exp.id]?.company?.[0]}
              />
              <InputField
                id={`position-${exp.id}`}
                label="직책/직무"
                value={exp.position}
                onChange={(e) =>
                  updateExperience(exp.id, "position", e.target.value)
                }
                errorMessage={state.experienceErrors[exp.id]?.position?.[0]}
              />
            </div>

            {/* 시작일, 종료일, 현재 재직중 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputField
                id={`start-${exp.id}`}
                label="시작일"
                type="month"
                value={exp.startDate}
                onChange={(e) =>
                  updateExperience(exp.id, "startDate", e.target.value)
                }
                errorMessage={state.experienceErrors[exp.id]?.startDate?.[0]}
              />
              <InputField
                id={`end-${exp.id}`}
                label="종료일"
                type="month"
                value={exp.endDate}
                onChange={(e) =>
                  updateExperience(exp.id, "endDate", e.target.value)
                }
                disabled={exp.current}
                errorMessage={state.experienceErrors[exp.id]?.endDate?.[0]}
              />
              <CheckboxField
                id={`current-${exp.id}`}
                label="현재 재직중"
                checked={exp.current}
                onCheckedChange={(checked: boolean) =>
                  updateExperience(exp.id, "current", checked)
                }
              />
            </div>

            {/* 업무 내용 */}
            <TextareaField
              id={`description-${exp.id}`}
              label="업무 내용"
              value={exp.description}
              onChange={(e) =>
                updateExperience(exp.id, "description", e.target.value)
              }
              rows={3}
            />
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default ExperienceCard;
