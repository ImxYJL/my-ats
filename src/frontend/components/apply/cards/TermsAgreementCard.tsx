"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "../Card";
import { CheckboxField } from "../../common/form";
import { useTermsAgreementActions } from "@/frontend/hooks/apply/useTermsAgreementActions";
import { useApplyFormState } from "@/frontend/providers/ApplyFormStateProvider";
import AgreementItem from "../AgreementItem";

const TermsAgreementCard = () => {
  const { state } = useApplyFormState();
  const { setAgreedToTerms, setAgreedToPrivacy } = useTermsAgreementActions();

  const [agreeAll, setAgreeAll] = useState(false);

  const handleAgreeAll = (value: boolean) => {
    setAgreeAll(value);
    setAgreedToTerms(value);
    setAgreedToPrivacy(value);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">약관 동의</CardTitle>
      </CardHeader>
      <CardContent className="px-2">
        {/* 전체 동의 */}
        <div className="py-4">
          <CheckboxField
            id="all"
            label={<span className="text-base font-medium">전체 동의</span>}
            checked={agreeAll}
            onCheckedChange={handleAgreeAll}
          />
        </div>

        {/* 구분선 */}
        <hr className="border-t border-gray-200" />

        {/* 필수 동의 */}
        <AgreementItem
          id="terms"
          label="개인정보 필수항목 수집 및 이용 동의"
          required
          checked={state.agreedToTerms}
          onCheckedChange={setAgreedToTerms}
        >
          <p className="mb-2">
            채용 절차 진행을 위해 귀하의 정보를 수집합니다.
          </p>
          <p className="font-semibold">1. 수집하는 개인정보의 항목</p>
          <p className="mb-2">
            성명, 이메일, 전화번호, 이력서 정보, 경력사항, 자격증, 병역사항,
            추천인 정보 등 지원서에 포함된 정보
          </p>
          <p className="font-semibold">2. 개인정보처리의 목적</p>
          <p className="mb-2">
            채용 관련 안내, 공지사항 전달, 적합성 판단 및 서류심사/면접 등에
            활용
          </p>
          <p className="font-semibold">3. 보유기간</p>
          <p>접수 지원 후 3년간 보유하며, 정보주체의 삭제 요청 시 즉시 파기</p>
        </AgreementItem>

        {/* 선택 동의 */}
        <AgreementItem
          id="privacy"
          label="개인정보 선택항목 수집 및 이용 동의"
          checked={state.agreedToPrivacy}
          onCheckedChange={setAgreedToPrivacy}
        >
          <p>
            선택항목은 회사 서비스 품질 개선을 위해 활용되며, 미동의 시 불이익은
            없습니다.
          </p>
        </AgreementItem>
      </CardContent>
    </Card>
  );
};

export default TermsAgreementCard;
