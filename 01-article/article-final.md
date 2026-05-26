# フリーランスのための生成AIサービス使い分けガイド（2026年5月版）

フリーランスや個人事業主が利用できる生成AIサービスは、2026年5月時点で十数種類に及ぶ。本記事では公式情報を基に、主要なサービスを **目的別に使い分ける視点** で整理する。

調査日：2026-05-25。料金は各社公式の個人向けプランの月額。1 USD = 155 円で換算した。

---

## まず、この記事の結論

- **文章作成・校正が中心** → Claude Pro または ChatGPT Plus（$20）
- **リサーチ・引用付き調査が必要** → Perplexity Pro（$20）
- **Office / Excel 案件が多い** → Microsoft Copilot（Microsoft 365 Personal 内、$9.99）
- **コードや自動化も扱う** → GitHub Copilot Pro（$10）または Cursor Pro（$20）を追加

**まず 1 つ契約し、案件の要件に応じて追加するのが現実的。** 全部契約すると月額が 1 万円を超えるため、主軸 1 件＋スポット追加が費用対効果に優れる。

---

## 月額プランの相場感

主要サービスの個人向け月額プランは概ね $20（約 3,100 円）前後に集まっている。

| 用途区分 | 代表サービス | 月額（目安） | 向いている人 |
|---|---|---|---|
| 文章作成・コーディング全般 | Claude Pro / ChatGPT Plus | $20 | 幅広い案件をこなしたい人 |
| 検索・引用調査 | Perplexity Pro | $20 | 出典明記が必要な納品物がある人 |
| Office 連携 | Microsoft Copilot（365 Personal 内） | $9.99 | Word / Excel 案件が主力の人 |
| IDE 統合コーディング | GitHub Copilot Pro / Cursor Pro | $10〜$20 | コード補完や自動化案件を受ける人 |
| 低価格チャット | Le Chat Pro（Mistral） | $14.99 | まず安く試したい人 |

Microsoft Copilot（$9.99）、GitHub Copilot Pro（$10）、Le Chat Pro（$14.99）など、Office 連携・コーディング用途は相対的に安価。Grok の SuperGrok（$30）はやや高めの設定で、価格帯には幅がある（出典：各社公式料金ページ）。

---

## 目的別の使い分け

### 文章作成・校正

- **Claude Pro**：公式では「複雑な文書作成と分析向け」と案内されており、長文の構成整理や校正に向く（出典：[claude.com/pricing](https://claude.com/pricing)）
- **ChatGPT Plus**：主力モデル GPT-5.5 を提供。OpenAI 公式では「専門業務向けのフロンティアモデルを利用可能」と案内（出典：[openai.com/chatgpt/overview](https://openai.com/chatgpt/overview)）

両者は機能の方向性が近く、文体の好みや既存ツール連携で選ぶのが現実的。

### リサーチ・調査

- **Perplexity Pro**：Web 検索に基づく **引用付き回答** と複数ソース比較に対応（出典：[perplexity.ai](https://www.perplexity.ai/)）
- **Gemini app**：Google 製品との連携が前提なら有力候補（出典：[gemini.google.com](https://gemini.google.com/)）

Perplexity は「リサーチ結果に出典の明記が必要な納品物」と相性がよい。

### コーディング・自動化

- **Claude Code**（Claude Pro 内）：コーディング・エージェント用途を公式が強調
- **Codex**（ChatGPT Plus 内）：「コードの作成・レビュー・出荷を支援するAIエージェント」（出典：[OpenAI 公式](https://openai.com/codex/)）
- **GitHub Copilot Pro**（$10）：IDE 統合中心。コード補完・agent mode・code review を提供（出典：[github.com/features/copilot](https://github.com/features/copilot)）
- **Cursor Pro**：AI コードエディタ。長時間のコーディングタスクに対応する Composer 2.5 を搭載

選定軸：IDE 統合を重視するなら GitHub Copilot / Cursor、CLI で柔軟に使いたいなら Claude Code / Codex。

> **注意**：Codex は ChatGPT Plus に含まれる機能であり、単体での追加費用はかからない。

### データ整理・Office 連携

- **Microsoft Copilot**（Microsoft 365 Personal、$9.99）：Word / Excel / PowerPoint / Outlook での AI 支援。データ入力・集計案件と相性がよい（出典：[microsoft.com/microsoft-365-copilot](https://www.microsoft.com/ja-jp/microsoft-365-copilot)）

---

## 月額プランか API か

- **月額プラン**：ブラウザや IDE で手軽に使いたい場合、利用量が中量以下、固定費で予測したい場合
- **API**：自前のスクリプトに組み込む、ボリュームが多く従量の方が安い、社内ツールに統合する場合

API は主要各社が 1M トークンあたり数ドル〜数十ドルの単価で提供している。Claude API は入力 $5・出力 $25、Gemini API は入力 $2・出力 $12 など、サービスごとに 2〜5 倍程度の差がある（出典：各社 API 料金ページ）。

---

## 契約前のチェック項目

1. **学習用途オプトアウト** — 主要サービスはオプトアウトを提供するが、個人向け UI・API・法人プランで取り扱いが異なる場合がある（例：Mistral Le Chat は「プランによる」と公式が明記）
2. **マルチモーダル対応** — 画像 OCR や音声書き起こしを案件で使う場合、対応モーダルを公式仕様で確認
3. **料金・モデル名の変動** — どちらも短期間で変わる。応募・契約時の再確認が必須

---

## まとめ

「どの 1 つを選ぶか」ではなく、**まず 1 つを主軸に選び、案件特性に応じて追加する** のが現実解。フリーランスの初期段階では Claude Pro または ChatGPT Plus を起点に、必要に応じて Perplexity や GitHub Copilot を加える構成がコストパフォーマンスに優れる。

各サービスの料金・モデル・出典 URL の完全な比較は [比較スプレッドシート](../02-data/ai-services-comparison.md) を参照。
