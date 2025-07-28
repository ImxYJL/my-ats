import type { JobDetail } from "@/types/jobDetail";

export const MOCKED_JOB_DETAIL: JobDetail = {
  id: 1,
  position: "frontend",
  department: "engineering",
  location: "seoul",
  experience: 3,
  employmentType: "full_time",
  deadline: "2024-02-15",
  description: "React, TypeScript를 활용한 웹 서비스 개발",
  skillsets: ["React", "TypeScript", "JavaScript"],

  // 본문 내용
  detail: [
    {
      title: "직무 소개",
      type: "text",
      content: "Frontend 엔지니어로서 다음과 같은 업무를 수행합니다.",
    },
    {
      title: "합류 시 수행할 업무",
      type: "list",
      items: [
        "React, TypeScript를 활용한 웹 애플리케이션 개발",
        "디자인 시스템 기반 UI 컴포넌트 설계 및 구현",
        "API 연동 및 비즈니스 로직 구현",
        "프론트엔드 성능 최적화 및 접근성 개선",
      ],
    },
    {
      title: "이런 분을 찾습니다",
      type: "list",
      items: [
        "웹 프론트엔드 개발 경력 3년 이상",
        "React 또는 Vue.js 기반 SPA 개발 경험",
        "팀 협업 및 커뮤니케이션 역량",
      ],
    },
  ],

  // 채용 단계
  steps: [
    {
      title: "서류 전형",
      description: "이력서 및 포트폴리오를 검토합니다.",
    },
    {
      title: "1차 인터뷰",
      description: "기술 인터뷰를 진행합니다.",
    },
    {
      title: "2차 인터뷰",
      description: "컬처핏 및 협업 관련 인터뷰를 진행합니다.",
    },
    {
      title: "최종 합격",
      description: "처우 협의 및 입사 일정을 조율합니다.",
    },
  ],
};

export const MOCKED_JOB_DETAILS: JobDetail[] = [MOCKED_JOB_DETAIL];
