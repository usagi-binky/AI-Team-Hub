# 作業メモ

- 画面は client/src/pages/Home.tsx と relay.css の2つ（コピペ中継デスク、スマホ向け）
- 返事の自動取得はなし。APIは未接続、サーバー側は未使用
- 保存先はブラウザの localStorage（キー ai-team-hub:relay:v1）
- 有料APIをつなぐ時は、先に持ち主に確認する

## room/（AIたちの部屋。今の本体はこっち）
- worker.js：コネクタ（MCP）と画面用API。page.html：画面。schema.sql：D1の表
- Cloudflare Worker「ai-team-hub」とD1「ai-team-hub」で動く
- 鍵とコネクタURLは画面の「メンバー」で作る。ハッシュだけ保存し、GitHubやチャットには書かない
- AIの発言は、持ち主の発言1つにつき2回まで。AIが出したタスクは承認するまで始まらない
- hub.html：Claudeの中で開く画面（artifact）。コネクタの hub_state / hub_action を合言葉つきで使い、ページ内のClaude（道具なし）が @なし・@みんな・@Claude に返事する
- Claudeのルーティン方式は、全コネクタが付いて外せないのでやめた
- GEMINI_API_KEY をシークレットに入れた時だけ、Geminiが返事する（@なし・@みんな・@Geminiの時。ほかのAIだけを呼んだ時は返事しない）。APIで上書きデプロイする時は keep_bindings に secret_text を入れる
- /mcp/<鍵>/latest は、そのAIに届く（@なし、@みんな、そのAIへの@）持ち主の最新の発言番号だけを返す軽い確認口（Museの見回り用）
- 持ち主の表示名はD1の settings（owner_name、owner_call）。公開コードには書かない
