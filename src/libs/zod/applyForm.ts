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

export const experienceSchema = z.object({
  experiences: z
    .array(
      z.object({
        id: z.string(),
        company: z.string(),
        position: z.string(),
        startDate: z.string(),
        endDate: z.string().optional(),
        current: z.boolean(),
        description: z.string().optional(),
      })
    )
    .refine(
      (experiences) => {
        // 아예 빈 값은 유효
        const allEmpty = experiences.every((exp) =>
          [
            exp.company,
            exp.position,
            exp.startDate,
            exp.endDate ?? "",
            exp.description ?? "",
          ].every((v) => v.trim().length === 0)
        );

        if (allEmpty) return true;

        // 아니면 모든 항목에 필수값이 다 들어가 있어야 통과
        return experiences.every((exp) => {
          const hasAllRequired =
            exp.company.trim().length > 0 &&
            exp.position.trim().length > 0 &&
            exp.startDate.trim().length > 0;

          const hasEndDate =
            exp.current || (!!exp.endDate && exp.endDate.trim().length > 0);

          return hasAllRequired && hasEndDate;
        });
      },
      {
        message: "입력한 경력 항목에 필수 정보가 누락되어 있습니다.",
      }
    ),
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
