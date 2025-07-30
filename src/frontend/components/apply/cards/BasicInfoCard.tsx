import { useApplyFormState } from "@/frontend/providers/ApplyFormStateProvider";
import InputField from "../../common/form/InputField";
import { Card, CardContent, CardHeader, CardTitle } from "../Card";

const BasicInfoCard = () => {
  const { state, handleChange } = useApplyFormState();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">기본 정보</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField
            id="name"
            label="이름"
            value={state.name}
            onChange={(e) => handleChange("name", e.target.value)}
            errorMessage={state.errors.name?.[0]}
            placeholder="홍길동"
            required
          />
          <InputField
            id="email"
            label="이메일"
            type="email"
            value={state.email}
            onChange={(e) => handleChange("email", e.target.value)}
            placeholder="example@email.com"
            errorMessage={state.errors.email?.[0]}
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField
            id="phone"
            label="연락처"
            value={state.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            errorMessage={state.errors.phone?.[0]}
            placeholder="010-1234-5678"
            required
          />
          <InputField
            id="portfolio"
            label="포트폴리오 URL"
            type="url"
            value={state.portfolioUrl || ""}
            onChange={(e) => handleChange("portfolioUrl", e.target.value)}
            errorMessage={state.errors.portfolioUrl?.[0]}
            placeholder="https://github.com/username"
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default BasicInfoCard;
