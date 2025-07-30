"use client";

import { useRouter } from "next/navigation";

const useApplyNavigation = () => {
  const router = useRouter();

  const goToApplyPage = (id: number) => {
    if (!id) {
      console.warn("지원 ID가 없습니다.");
      return;
    }

    router.push(`/apply/${id}`);
  };

  return { goToApplyPage };
};

export default useApplyNavigation;
