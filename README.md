# 医学物理士認定試験 CBT過去問演習アプリ（2019〜2024年度）

個人学習用のオフライン対応CBT演習Webアプリです（物理工学系 選択540問・記述59題 ／ 医学生物系 選択360問）。

## GitHub Desktop での初回公開＆更新手順

### 1. 初回公開（GitHub Desktop）
1. [GitHub Desktop](https://desktop.github.com/) をインストールし、GitHubアカウントでサインインします。
2. メニューの **File → Add local repository...** を選び、このフォルダ（`NEWmedphys-app2027`）を指定します。
3. 「This directory does not appear to be a Git repository」と表示されたら **「create a repository」** をクリックし、**Create Repository** を押します。
4. 右上の **「Publish repository」** を押し、名前（例：`medphys-cbt`）を入力して公開します（無料プランでGitHub Pagesを使う場合は「Keep this code private」のチェックを外します）。
5. GitHubのWeb画面で **Settings → Pages → Branch: `main` / `/ (root)` → Save** を設定すると、数分で公開URLが発行されます。

### 2. 今後のアプリ更新手順
1. このフォルダ内のファイルを更新します。
2. iPhoneのオフラインキャッシュを最新化するため、`sw.js` 2行目の `CACHE_NAME` の数字を1つ上げます（例：`v2027-02` → `v2027-03`）。
3. GitHub Desktop を開き、左下に簡単なメモ（例：`問題修正`）を入力して **「Commit to main」→「Push origin」** を押します。

## PC ⇄ iPhone 間の進捗同期方法
アプリ上部ヘッダーの **「進捗同期」** ボタンから、以下の2通りの方法で全学習記録（進捗バー・回答記録・見直し/わからないマーク・演習履歴・解説メモ・Obsidian設定）を同期できます。

1. **GitHub Secret Gist クラウド自動同期（おすすめ）**
   - GitHubの個人用アクセストークン（`gist` 権限のみ）をPCとiPhoneそれぞれに入力すると、非公開Gist経由で双方向マージ同期（PCとiPhone両方の最新進捗を統合）ができます。
2. **バックアップファイル（JSON）で同期**
   - 「バックアップ保存」で書き出したJSONファイルを AirDrop / iCloud Drive 経由で別端末に送り、「読み込む（マージ／上書き）」するだけで移行できます。
