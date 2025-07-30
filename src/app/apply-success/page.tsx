"use client";

import { Button } from "@/frontend/components/common";
import { ArrowRight, CheckCircle, FileText, Home } from "lucide-react";
import { useRouter } from "next/navigation";

const ApplySuccessPage = () => {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md flex flex-col items-center text-center space-y-8">
        {/* Success Icon */}
        <div>
          <div className="w-20 h-20 flex items-center justify-center bg-green-100 rounded-full mx-auto mb-4">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            지원이 완료되었습니다!
          </h1>
          <p className="text-sm text-gray-600">소중한 지원에 감사드립니다.</p>
        </div>

        {/* 문의 안내 */}
        <div className="bg-gray-100 rounded-md p-4 w-full">
          <p className="text-sm text-gray-600">
            문의사항이 있으시면{" "}
            <a
              href="mailto:recruit@company.com"
              className="text-green-600 hover:underline"
            >
              recruit@company.com
            </a>
            으로 연락 주세요.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
          <Button
            onClick={() => router.push("/")}
            styleType="custom"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 border border-gray-300 hover:bg-gray-100 text-gray-800"
          >
            <Home className="w-4 h-4" />
            홈으로 돌아가기
          </Button>

          <Button
            onClick={() => router.push("/jobs")}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white"
          >
            <FileText className="w-4 h-4" />
            다른 포지션 보기
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </main>
  );
};

export default ApplySuccessPage;
