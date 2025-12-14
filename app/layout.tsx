import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AuroraBackground } from "@/components/ui/aurora-background";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "FluxOS - 流体系统",
  description: "从意图到执行的无缝流转。用户只需表达意图，AI自动重构界面，提供当下最需要的工具组合。",
  keywords: ["FluxOS", "AI", "生产力", "任务管理", "智能助手"],
  authors: [{ name: "FluxOS Team" }],
  openGraph: {
    title: "FluxOS - 流体系统",
    description: "从意图到执行的无缝流转",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="dark">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        <AuroraBackground>
          {children}
        </AuroraBackground>
      </body>
    </html>
  );
}
