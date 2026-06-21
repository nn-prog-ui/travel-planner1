# 旅費シミュレーター ＋ AI旅程プランナー

## ローカルで動かす場合
```
npm install
npm run dev
```

## Vercelで公開する手順

1. このフォルダをGitHubの新規リポジトリにアップロード
2. https://vercel.com にアクセスし、GitHubでログイン
3. 「Add New」→「Project」→ このリポジトリを選択
4. 環境変数を設定（重要・これがないとAI旅程作成が動きません）
   - Settings → Environment Variables
   - Key: `ANTHROPIC_API_KEY`
   - Value: 自分のAnthropic APIキー（https://console.anthropic.com/ で取得）
5. 「Deploy」をクリック
6. 数分で公開URLが発行されます（例：travel-planner-xxxx.vercel.app）

## 独自ドメインを設定する場合
Vercel管理画面 → Settings → Domains → 取得したドメインを入力

## アフィリエイトリンクの差し替え
`app/page.js` 内の `AFFILIATES_DOMESTIC` と `AFFILIATES_OVERSEAS` の
`url` の値を、A8.net等で発行された自分のアフィリエイトリンクに置き換えてください。
