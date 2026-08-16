import { z } from "zod";

export const basicInfoSchema = z.object({
  name: z.string().min(1, "이름을 입력해주세요."),
  email: z.email({ message: "유효한 이메일을 입력해주세요." }),
  phone: z
    .string()
    .min(1, "연락처를 입력해주세요.")
    .regex(/^01[016789]-\d{3,4}-\d{4}$/, "유효한 휴대폰 번호 형식이 아닙니다."),
  portfolioUrl: z.string().optional(),
});

export const resumeSchema = z.object({
  resumeFiles: z.array(z.instanceof(File)).refine(
    (files) => {
      return files.every((file) => /\.(pdf|docx?)$/i.test(file.name));
    },
    {
      message: "PDF, DOC, DOCX 파일만 업로드 가능합니다.",
    }
  ),
});

export const experienceItemSchema = z
  .object({
    id: z.string(),
    company: z.string(),
    position: z.string(),
    startDate: z.string(),
    endDate: z.string().optional(),
    current: z.boolean(),
    description: z.string().optional(),
  })
  .superRefine((exp, ctx) => {
    // 항목이 통째로 비어 있으면 유효(선택 입력)
    const isEmpty = [
      exp.company,
      exp.position,
      exp.startDate,
      exp.endDate ?? "",
      exp.description ?? "",
    ].every((v) => v.trim().length === 0);

    if (isEmpty) return;

    // 값이 하나라도 있으면 필수 필드를 개별 검사 → 필드 단위 이슈 발생
    // (배열 안 항목이라 Zod가 path 앞에 experiences 인덱스를 자동으로 붙여줌)
    if (exp.company.trim().length === 0)
      ctx.addIssue({
        code: "custom",
        path: ["company"],
        message: "회사명을 입력해주세요.",
      });

    if (exp.position.trim().length === 0)
      ctx.addIssue({
        code: "custom",
        path: ["position"],
        message: "직책/직무를 입력해주세요.",
      });

    if (exp.startDate.trim().length === 0)
      ctx.addIssue({
        code: "custom",
        path: ["startDate"],
        message: "시작일을 입력해주세요.",
      });

    const hasEndDate =
      exp.current || (!!exp.endDate && exp.endDate.trim().length > 0);
    if (!hasEndDate)
      ctx.addIssue({
        code: "custom",
        path: ["endDate"],
        message: "종료일을 입력하거나 현재 재직중을 선택해주세요.",
      });
  });

export const experienceSchema = z.object({
  experiences: z.array(experienceItemSchema),
});

export const coverLetterSchema = z.object({
  coverLetter: z.string().min(1, "자기소개를 입력해주세요."),
});

export const referralSourceSchema = z.object({
  referralSource: z.string().min(1, "채용공고 출처를 선택해주세요."),
});

export const extraSchema = z.object({
  agreedToTerms: z.literal(true, { message: "이용약관에 동의해주세요." }),
  agreedToPrivacy: z.boolean().default(false),
});

export const fullApplicationSchema = basicInfoSchema
  .extend(resumeSchema.shape)
  .extend(experienceSchema.shape)
  .extend(coverLetterSchema.shape)
  .extend(referralSourceSchema.shape)
  .extend(extraSchema.shape);

export const stateSchema = fullApplicationSchema.extend({
  agreedToPrivacy: z.boolean(),
  agreedToTerms: z.boolean(),
});
