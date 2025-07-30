"use client";

import { Card, CardContent } from "@/frontend/components/apply/Card";
import { Button } from "@/frontend/components/common";
import { Award, Target, Users } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  const stats = [
    { label: "직원 수", value: "500+" },
    { label: "열린 포지션", value: "25+" },
    { label: "평균 경력", value: "5년" },
  ];

  const values = [
    {
      icon: <Users className="w-8 h-8 text-green-600" />,
      title: "협업",
      description: "다양한 배경의 동료들과 함께 성장합니다",
    },
    {
      icon: <Target className="w-8 h-8 text-green-600" />,
      title: "혁신",
      description: "새로운 기술과 아이디어로 변화를 만듭니다",
    },
    {
      icon: <Award className="w-8 h-8 text-green-600" />,
      title: "성장",
      description: "개인과 회사가 함께 발전하는 환경을 제공합니다",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            함께 성장할
            <br />
            <span className="text-green-600">동료를 찾습니다</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            혁신적인 기술과 창의적인 아이디어로 더 나은 세상을 만들어가는 여정에
            함께하세요.
          </p>
          <div className="flex justify-center">
            <Button
              onClick={() => {
                router.push("/jobs");
              }}
              styleType="primary"
              className="bg-green-600 hover:bg-green-700 text-lg px-8 py-3"
            >
              채용공고 보기
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-3xl font-bold text-green-600 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              우리의 가치
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Company에서는 이런 가치를 바탕으로 함께 일하고 성장합니다.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-8">
                  <div className="flex justify-center mb-4">{value.icon}</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
