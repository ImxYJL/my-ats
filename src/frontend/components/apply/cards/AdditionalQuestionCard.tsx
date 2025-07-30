"use client";

import { useApplyFormState } from "@/frontend/providers/ApplyFormStateProvider";
import { Card, CardContent, CardHeader, CardTitle } from "../Card";
import { SelectField } from "../../common/form";

const AdditionalQuestionCard = () => {
  const { state, dispatch } = useApplyFormState();

  const handleInputChange = (field: "referralSource", value: string) => {
    dispatch({
      type: "UPDATE",
      field,
      value,
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">추가 질문</CardTitle>
      </CardHeader>
      <CardContent>
        <SelectField
          id="referral-source"
          label="채용공고를 어떻게 알게 되셨나요?"
          value={state.referralSource}
          onChange={(value) => handleInputChange("referralSource", value)}
          errorMessage={state.errors.referralSource?.[0]}
          options={[
            { value: "company-website", label: "회사 홈페이지" },
            { value: "job-portal", label: "채용 포털" },
            { value: "social-media", label: "소셜미디어" },
            { value: "referral", label: "지인 추천" },
            { value: "other", label: "기타" },
          ]}
          required
        />
      </CardContent>
    </Card>
  );
};

export default AdditionalQuestionCard;
