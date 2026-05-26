# 生成AIサービス比較（2026-05-25 調査）

公開情報のみを一次情報（公式サイト）から収集。推測値は入れず、未確認は「不明」と明記。

円換算は **1 USD = 155 円** で固定（小数点以下四捨五入）。

---

## 用途別おすすめ早見表

| 用途 | 第一候補 | 代替候補 | 目安月額 |
|---|---|---|---|
| 文章作成・長文校正 | Claude Pro | ChatGPT Plus | $20（約 3,100 円） |
| リサーチ・引用付き調査 | Perplexity Pro | Gemini app | $20（約 3,100 円） |
| コーディング（IDE 統合） | GitHub Copilot Pro | Cursor Pro | $10〜$20 |
| コーディング（CLI/エージェント） | Claude Code（Claude Pro 内） | Codex（ChatGPT Plus 内） | $20（いずれも含有） |
| Office / Excel 業務 | Microsoft Copilot（365 Personal） | — | $9.99（約 1,548 円） |
| API・スクリプト組み込み | 用途・量で選択（下表参照） | — | 従量課金 |

> **まず 1 つ選び、案件要件に応じて追加するのが現実的。** 全サービスを併用すると月額が 1 万円を超えるため、主軸 1 件＋必要に応じてスポット契約が効率的。

---

## 個人向けプラン比較

チャット UI・IDE ツール・資料解析など、個人が直接操作して使うサービスの月額プランを整理する。

| ID | サービス名 | 種別 | 提供元 | プラン名 | 月額 (USD) | 月額 (円換算) | 主なモデル (2026-05) | 学習オプトアウト | 対応モーダル | 主な用途 |
|---|---|---|---|---|---:|---:|---|---|---|---|
| A01 | Claude | チャット / エージェント | Anthropic | Pro | $20.00 | 3,100 円 | Claude Opus 4.7 | 可（Pro プラン） | テキスト・画像・音声 | コーディング・長文作成・分析 |
| A02 | ChatGPT | チャット / エージェント | OpenAI | Plus | $20.00 | 3,100 円 | GPT-5.5 | 可（設定で無効化） | テキスト・画像・音声 | 専門業務・コーディング |
| A03 | Gemini app | チャット / Google 連携 | Google LLC | Google AI Pro | $19.99 | 3,098 円 | Gemini 3.1 Pro Preview | 可（設定で無効化） | テキスト・画像・音声・動画 | Google サービス連携・マルチモーダル |
| A04 | Microsoft Copilot | チャット / Microsoft 365 統合 | Microsoft | Microsoft 365 Personal に含有 | $9.99 | 1,548 円 | 不明（Microsoft 製） | 可 | テキスト・画像・音声・動画 | Word / Excel / PowerPoint / Outlook での AI 支援 |
| A05 | Perplexity Pro | 検索 / チャット | Perplexity AI, Inc. | Pro | $20.00 | 3,100 円 | Sonar Pro | 可 | テキスト・画像 | Web 検索ベースの引用付き回答・複数ソース比較 |
| A06 | Codex | IDE / CLI / エージェント（ChatGPT Plus に含有） | OpenAI | ChatGPT Plus に含有 | — ※ | — ※ | GPT-5.5 / GPT-5.3-Codex | 可（ChatGPT Plus 準拠） | テキスト・画像 | コード作成・レビュー・出荷支援 |
| A07 | DeepSeek | チャット | Hangzhou DeepSeek AI Co., Ltd. | Free | $0.00 | 0 円 | DeepSeek-V4-Pro | 不明 | テキスト | Thinking mode・tool calls・1M context |
| A08 | Le Chat | チャット / コーディング支援 | Mistral AI | Pro | $14.99 | 2,323 円 | Mistral Large 3 | プランによる ※ | テキスト・画像・音声 | 会話・調査・コーディング・画像生成 |
| A09 | Grok | チャット / エージェント | xAI | SuperGrok | $30.00 | 4,650 円 | Grok 4.3 | 可 | テキスト・画像・音声・動画 | 長文コンテキスト・推論・tool calling |
| A13 | NotebookLM | 資料解析 / チャット | Google | 不明（現在無料） | 不明 | 不明 | 不明 | 可 | テキスト・画像・音声・動画 | アップロード資料を根拠に引用付き回答・音声概要を生成 |
| A14 | GitHub Copilot | IDE / CLI | GitHub, Inc. | Copilot Pro | $10.00 | 1,550 円 | 複数モデル対応 | 可 | テキスト・画像 | コード補完・Chat・agent mode・code review |
| A15 | Cursor | IDE / エージェント | Anysphere, Inc. | Pro | $20.00 | 3,100 円 | Composer 2.5 | 可 | テキスト・画像 | 長時間コーディング・複雑な指示処理 |

> ※ **Codex** は ChatGPT Plus（月額 $20）に含まれるエージェント機能。追加料金は不要だが、単体プランは存在しない。  
> ※ **Le Chat** の学習オプトアウトはプランによって異なる（公式が明記）。Pro プランの詳細は Mistral 公式サイトで要確認。

---

## API・開発用途比較

自前のスクリプトや社内ツールに組み込む場合、または大量利用で従量課金が有利な場合の参考表。  
月額プランとは対象モデル・料金体系が異なるため、個人向けプラン表と分けて記載する。

| ID | サービス名 | 種別 | 提供元 | 主要モデル (2026-05) | 入力 ($/1M tok) | 出力 ($/1M tok) | 入力 (円換算) | 出力 (円換算) | 学習オプトアウト | 対応モーダル | 備考 |
|---|---|---|---|---|---:|---:|---:|---:|---|---|---|
| A01 | Claude API | チャット / エージェント API | Anthropic | Claude Opus 4.7 | $5.00 | $25.00 | 775 円 | 3,875 円 | 可 | テキスト・画像・音声 | — |
| A02 | OpenAI API | チャット / エージェント API | OpenAI | GPT-5.5 | $5.00 | $30.00 | 775 円 | 4,650 円 | 可 | テキスト・画像・音声 | — |
| A03 | Gemini API | チャット / マルチモーダル API | Google LLC | Gemini 3.1 Pro Preview | $2.00 | $12.00 | 310 円 | 1,860 円 | 可 | テキスト・画像・音声・動画 | — |
| A05 | Perplexity API | 検索 / チャット API | Perplexity AI, Inc. | Sonar Pro | $3.00 | $15.00 | 465 円 | 2,325 円 | 可 | テキスト・画像 | — |
| A07 | DeepSeek API | チャット API | Hangzhou DeepSeek AI Co., Ltd. | DeepSeek-V4-Pro | $0.435 ⚠ | $0.87 ⚠ | 67 円 ⚠ | 135 円 ⚠ | 不明 | テキスト | ⚠ 2026-05-31 15:59 UTC までの期間限定割引価格。通常価格は入力 $1.74 / 出力 $3.48 |
| A08 | Mistral API | チャット / コーディング API | Mistral AI | Mistral Large 3 | $0.50 | $1.50 | 78 円 | 233 円 | プランによる | テキスト・画像・音声 | — |
| A09 | xAI API | チャット API | xAI | Grok 4.3 | $1.25 | $2.50 | 194 円 | 388 円 | 可 | テキスト・画像・音声・動画 | — |
| A10 | Meta Llama API | テキスト / マルチモーダル API | Meta | Llama 4 Scout / Maverick | 不明 | 不明 | — | — | 可 | テキスト・画像 | オープンウェイト。Llama API 経由のほか、セルフホスト可 |
| A11 | Gemma（ローカル） | オープンウェイト | Google | Gemma 4 | — | — | — | — | 不明 | テキスト・画像・音声 | ローカル実行が主用途。API 連携も可。個人向け月額プランなし |
| A12 | Cohere API | エンタープライズ / チャット API | Cohere Inc. | Command A+ | $2.50 | $10.00 | 388 円 | 1,550 円 | 可 | テキスト・画像 | API・プライベート導入が主用途。個人向け月額プランなし |

---

## 補足

- 「不明」は **未推測の正直値**。一次情報で確認できなかった場合に使用する。
- 対応モーダルの「未確認」は公式で明記されていない入力形式を意味し、非対応の断定ではない。
- **「学習オプトアウト」の注意**：同じサービスでも、個人向け UI・API・法人プランで取り扱いが異なる場合がある。重要な業務ではプランページで最新情報を確認すること。
- **DeepSeek の API 料金** は期間限定割引（2026-05-31 15:59 UTC まで）。通常価格は入力 $1.74 / 出力 $3.48。
- **Codex** は ChatGPT Plus に含まれるため、個人向けプラン表では月額を「—」とし、重複集計を避けている。
- **Gemini app** の月額は米国向け Google AI Pro（$19.99）を掲載。日本向けプラン・料金は公式サイトで要確認。
- 各サービスの料金・モデル名・プラン構成は短期間で変動する。応募・契約時は再確認が必須。

詳細な分類基準は [classification-rules.md](classification-rules.md)、出典 URL は [sources.md](sources.md) を参照。
