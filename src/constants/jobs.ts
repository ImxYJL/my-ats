import { createOptionRecord } from "@/types/utils";
import type { Option } from "@/types/utils";

export const DEPARTMENTS: Option[] = [
  { value: "engineering", label: "엔지니어링" },
  { value: "design", label: "디자인" },
  { value: "product", label: "프로덕트" },
  { value: "marketing", label: "마케팅" },
  { value: "sales", label: "영업" },
  { value: "support", label: "고객지원" },
  { value: "hr", label: "인사" },
  { value: "finance", label: "재무" },
  { value: "legal", label: "법무" },
  { value: "operations", label: "운영" },
] as const;

export const LOCATIONS: Option[] = [
  { value: "seoul", label: "서울" },
  { value: "gyeonggi", label: "경기" },
  { value: "incheon", label: "인천" },
  { value: "busan", label: "부산" },
  { value: "daegu", label: "대구" },
  { value: "daejeon", label: "대전" },
  { value: "ulsan", label: "울산" },
  { value: "gwangju", label: "광주" },
  { value: "gangwon", label: "강원" },
  { value: "chungcheong", label: "충청" },
  { value: "jeolla", label: "전라" },
  { value: "gyeongsang", label: "경상" },
  { value: "jeju", label: "제주" },
  { value: "remote", label: "원격 근무" },
] as const;

export const POSITIONS: Option[] = [
  { value: "frontend", label: "프론트엔드 개발자" },
  { value: "backend", label: "백엔드 개발자" },
  { value: "fullstack", label: "풀스택 개발자" },
  { value: "mobile", label: "모바일 앱 개발자" },
  { value: "devops", label: "DevOps 엔지니어" },
  { value: "qa", label: "QA 엔지니어" },
  { value: "pm", label: "프로덕트 매니저" },
  { value: "designer", label: "UI/UX 디자이너" },
  { value: "data", label: "데이터 엔지니어" },
  { value: "ai", label: "AI/ML 엔지니어" },
  { value: "security", label: "보안 엔지니어" },
  { value: "planner", label: "서비스 기획자" },
  { value: "marketer", label: "마케터" },
  { value: "sales", label: "영업 담당자" },
  { value: "cs", label: "고객지원" },
  { value: "hr", label: "인사담당자" },
  { value: "finance", label: "재무담당자" },
] as const;

export const EMPLOYMENT_TYPES: Option[] = [
  { value: "full_time", label: "정규직" },
  { value: "part_time", label: "파트타임" },
  { value: "contract", label: "계약직" },
  { value: "intern", label: "인턴" },
  { value: "freelance", label: "프리랜서" },
  { value: "outsourcing", label: "외주" },
] as const;

export const DEPARTMENT_LABELS = createOptionRecord(DEPARTMENTS);
export const LOCATIONS_LABELS = createOptionRecord(LOCATIONS);
export const POSITIONS_LABELS = createOptionRecord(POSITIONS);
