"use client";

import { useApplyFormState } from "@/frontend/providers/ApplyFormStateProvider";
import { Card, CardContent, CardHeader, CardTitle } from "../Card";
import { TextareaField } from "../../common/form";

const CoverLetterCard = () => {
  const { state, handleChange } = useApplyFormState();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">자기소개서</CardTitle>
      </CardHeader>
      <CardContent>
        <TextareaField
          id="coverLetter"
          label="지원동기 및 자기소개"
          value={state.coverLetter}
          onChange={(e) => handleChange("coverLetter", e.target.value)}
          errorMessage={state.errors.coverLetter?.[0]}
          rows={8}
          maxLength={2000}
          required
        />
        <p className="text-xs text-gray-500 mt-1">
          {state.coverLetter.length}/2000자
        </p>
      </CardContent>
    </Card>
  );
};

export default CoverLetterCard;
