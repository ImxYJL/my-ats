# my-ats

지원서 제출 폼 

🔗 **Live Demo**: [my-ats-two.vercel.app/apply/1](https://my-ats-two.vercel.app/apply/1)

## 핵심 구현

- **복합 객체·배열 필드(경력) 폼**에서 상태 변경(Reducer)과 검증(Zod) 책임 분리
- 경력은 **항목별 필드 단위 검증** — 어느 항목의 어느 필드가 문제인지까지, 에러를 항목 id로 매핑
- 제출 전엔 조용, 제출 후 필드별 실시간 재검증 (onSubmit + reValidate)

## Tech Stack

![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-4-3E67B1?style=flat-square&logo=zod&logoColor=white)
![TanStack Query](https://img.shields.io/badge/TanStack_Query-5-FF4154?style=flat-square&logo=reactquery&logoColor=white)

## Getting Started

```bash
npm install
npm run dev
```

[http://localhost:3000](http://localhost:3000)
