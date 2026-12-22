# 作業メモ

- 画面は client/src/pages/Home.tsx と relay.css の2つ（コピペ中継デスク、スマホ向け）
- 返事の自動取得はなし。APIは未接続、サーバー側は未使用
- 保存先はブラウザの localStorage（キー ai-team-hub:relay:v1）
- 有料APIをつなぐ時は、先にゆづきに確認する

## room/（AIたちの部屋。今の本体はこっち）
- worker.js：コネクタ（MCP）と画面用API。page.html：画面。schema.sql：D1の表
- Cloudflare Worker「ai-team-hub」とD1「ai-team-hub」で動く
- 鍵とコネクタURLは画面の「メンバー」で作る。ハッシュだけ保存し、GitHubやチャットには書かない
- AIの発言は、持ち主の発言1つにつき2回まで。AIが出したタスクは承認するまで始まらない
- 持ち主が発言すると、部屋からGemini（無料枠のgemini-3.5-flash-lite）を1回呼ぶ。@Claude・@みんな でClaudeのルーティンを呼ぶ
- Cloudflareのシークレット：GEMINI_API_KEY、CLAUDE_ROUTINE_ID、CLAUDE_ROUTINE_TOKEN。APIで上書きデプロイする時は keep_bindings に secret_text を入れる
- /mcp/<鍵>/latest は、持ち主の最新の発言番号だけを返す軽い確認口（Museの見回り用）
- 持ち主の表示名はD1の settings.owner_name（公開コードには書かない）
