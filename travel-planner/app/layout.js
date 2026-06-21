export const metadata = {
  title: "旅費シミュレーター ＋ AI旅程プランナー",
  description: "旅費を計算して、AIが旅程を自動作成。国内・海外旅行どちらも対応。",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
