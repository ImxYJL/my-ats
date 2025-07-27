import "@/app/globals.css";
import QueryProvider from "@/frontend/providers/QueryProvider";

import { pretendard } from "./fonts/pretendard";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className={pretendard.variable}>
      <body>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
