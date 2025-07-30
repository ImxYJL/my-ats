"use client";

import { useApplyFormState } from "@/frontend/providers/ApplyFormStateProvider";
import { Card, CardContent, CardHeader, CardTitle } from "../Card";
import { Upload, X } from "lucide-react";
import Button from "../../common/Button";
import Label from "../../common/Label";
import { useResumeActions } from "@/frontend/hooks/apply/useResumeActions";

const ResumeUploadCard = () => {
  const { state } = useApplyFormState();
  const { handleFileUpload, removeFile } = useResumeActions();

  const uploadedFiles = state.resumeFiles;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">이력서 및 첨부파일</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label>
            이력서 <span className="text-red-500"> *</span>
          </Label>
          <div className="mt-2 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[var(--primary)] transition-colors">
            <input
              type="file"
              id="resume"
              className="hidden"
              accept=".pdf,.doc,.docx"
              multiple
              onChange={handleFileUpload}
            />
            <label htmlFor="resume" className="cursor-pointer">
              <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-600">
                파일을 드래그하거나 클릭하여 업로드
              </p>
              <p className="text-xs text-gray-500 mt-1">
                PDF, DOC, DOCX 파일만 업로드 가능 (최대 10MB)
              </p>
            </label>
          </div>
        </div>

        {uploadedFiles.length > 0 && (
          <div className="space-y-2">
            <Label>업로드된 파일</Label>
            {uploadedFiles.map((file, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <span className="text-sm text-gray-700">{file.name}</span>
                <Button
                  styleType="custom"
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                  onClick={() => removeFile(index)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ResumeUploadCard;
