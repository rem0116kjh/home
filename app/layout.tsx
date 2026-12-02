import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "VisualCamp | AI 시선추적",
  description: "광고를 보는 순서와 글을 읽는 과정을 살피는 비주얼캠프의 시선추적 기술. 기업, 학원, 학교를 위한 Eyedid, 리드AI, 리드포스쿨을 소개합니다.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
