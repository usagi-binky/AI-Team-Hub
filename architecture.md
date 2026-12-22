# AI Team Hub アーキテクチャ

## MVP構成
React + TypeScript + Tailwind CSSの単一画面。現段階はフロントエンド内のモック状態で、ユーザー入力から各AIが会話に応じて選んだ視点の回答を段階表示する。固定の担当職は持たず、将来はサーバー側のオーケストレーターが依頼内容に応じて参加・視点・順番を調整する。

## デザイン

候補スタイル：
- Quiet command center（確率 0.04）：静かな業務司令室。余白と細い罫線で集中感を出す。
- Neon operations（確率 0.03）：暗い背景と発光アクセントでAI群を演出する。
- Editorial workspace（確率 0.02）：雑誌のようなタイポグラフィと紙面構成で知的な共同作業を表現する。

採用：Quiet command center。

- Design Movement：Swiss International Typographic Styleをベースにした現代的なプロダクトUI。
- Core Principles：情報の階層、余白、状態の可視化、低摩擦の操作。
- Color Philosophy：暖色のオフホワイトを基調に、深いインク色とコーラルをアクセントにする。長時間の作業でも疲れにくく、AIの活動だけを軽く強調する。
- Layout Paradigm：左のメンバー台帳、中央の会話、右の共有メモという横長の作業机。中央にすべてを集めず、役割を空間で分ける。
- Signature Elements：番号付きセクション、細い縦罫線、AIメンバーごとの小さなカラードット。
- Interaction Philosophy：操作の結果を即時に状態として返し、AIが動いている理由を短いラベルで説明する。
- Animation：回答中は控えめなドット点滅、カード出現は150msのスライド。派手な連続アニメーションは使わない。
- Typography System：Inter系のサンセリフを基本に、見出しは太め、メタ情報は小さく字間を広げる。
- Brand Essence：複数のAIを一つのチームとして動かす作業デスク。実務的、透明、協働的。
- Brand Voice：「AIを選ぶ」より「チームを組む」。CTAは短く具体的にする。
- Wordmark / mark：5つの小さな点が一つの括弧に収まるマーク。
- Signature Brand Color：Coral #F06449。
