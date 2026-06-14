# YABAI BBS

GitHub Pages + React + Vite + Supabase で動く、シンプルな掲示板です。

## 機能

- メールアドレス登録・ログイン
- スレッド投稿・返信
- 管理者タグ
- EXP / LV表示
- JPG / PNG / GIF / WebP / PDF / TXT 添付（最大10MB）
- 投稿・返信の通報
- 固定投稿
- 禁止ワード
- 期限付きBAN・永久BAN・BAN解除
- 管理ログ
- 利用規約・禁止事項・自己責任の注意書き
- Supabase RLS と Security Definer RPC による権限制御

## 重要なセキュリティ方針

- GitHubへ `service_role`、Secret Key、管理者メール、管理者パスワードを保存しない。
- ブラウザでは Supabase の Publishable Key（旧 anon key）だけを使う。
- 管理者判定は画面表示ではなく、データベース側の `is_admin()` でも必ず確認する。
- `.env` は `.gitignore` 済み。
- 管理者権限はSupabase SQL EditorからUUIDを指定して1回だけ付与する。

## 1. Supabaseを作る

1. Supabaseで新規プロジェクトを作成。
2. `SQL Editor` を開く。
3. `supabase/schema.sql` を全部貼り付けて実行。
4. `Authentication > URL Configuration` で以下を設定。
   - Site URL: `https://あなたのGitHub名.github.io/リポジトリ名/`
   - Redirect URLsにも同じURLを追加。
5. `Authentication > Providers > Email` でメール確認を有効化することを推奨。
6. `Project Settings > API Keys` から以下を控える。
   - Project URL
   - Publishable key（または旧 anon key）
   - Secret key / service_role は使わない。

## 2. ローカルで動かす

```bash
cp .env.example .env
```

`.env` を編集。

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY
```

実行。

```bash
npm install
npm run dev
```

## 3. 最初の管理者を設定

1. Web画面から自分のアカウントを登録。
2. Supabase SQL Editorで実行。

```sql
select id, email from auth.users order by created_at;
```

3. 自分のUUIDを使って実行。

```sql
update public.profiles
set role = 'admin'
where id = 'ここに自分のUUID';
```

ログアウトして再ログインすると「管理者モード」が表示されます。

## 4. GitHubへ置く

GitHubで空のリポジトリを作り、このフォルダで実行。

```bash
git init
git add .
git commit -m "掲示板を追加"
git branch -M main
git remote add origin https://github.com/あなたの名前/リポジトリ名.git
git push -u origin main
```

## 5. GitHub Actions Secrets

GitHubのリポジトリで `Settings > Secrets and variables > Actions` を開き、次を追加。

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`

Publishable Keyはブラウザ利用を前提としたキーですが、設定を一か所にまとめるためActions Secretsを使っています。ビルド後のJavaScript内には含まれます。安全性はRLSで確保します。

## 6. GitHub Pagesを有効化

1. `Settings > Pages`
2. `Build and deployment > Source`
3. `GitHub Actions` を選択
4. `Actions` タブでデプロイ完了を確認

公開URL:

```text
https://あなたのGitHub名.github.io/リポジトリ名/
```

## 公開前チェック

- 管理者アカウントは長い固有パスワードを使う。
- GitHubアカウントとSupabaseダッシュボードで2要素認証を有効にする。
- Supabaseの漏えい保護・Security Advisorを確認する。
- メール確認を有効にする。
- 公開規模が大きい場合はCAPTCHA、削除依頼窓口、プライバシーポリシー、バックアップを追加する。
- 添付ファイルはウイルススキャンをしていないため、許可形式を安易に増やさない。
