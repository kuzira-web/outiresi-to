# おうちレシート v1.0.0

Android向けの家族間レシート作成PWA。サーバー側の処理・外部API・外部フォントは不要です。対応想定：mini pocket printer S1 / Luck Jingle。PNG幅384px（暫定）。

## 導入（GitHub Pages）

1. ZIPを展開する。GitHub（https://github.com/）で無料アカウントを作成・ログインする。
2. New repository で `ouchi-receipt` などの名前を付け、Public を選択して作成する。個人の名前・金額・バックアップ・出力画像は絶対にアップロードしない。
3. Add file → Upload files から、展開したフォルダの**中身**をリポジトリのルートへアップロードしてコミットする。`index.html` がルートに来ること。`icons/` フォルダの位置も維持する。Androidのファイル選択でフォルダが維持されない場合は、最初にルートのファイルをアップロードし、Add file → Create new file で `icons/.keep` を作ってコミットし、iconsフォルダ内に移動して3つのPNGをアップロードする。`.nojekyll` は任意（見えない場合は省略可）。テスト・説明ファイルは公開に必須ではない。
4. リポジトリの Settings → Pages → Build and deployment で Source を `Deploy from a branch` にし、`main`（実際の既定ブランチ）・`/(root)` を選び、Save。
5. 公開されたHTTPS URL（例：`https://ユーザー名.github.io/ouchi-receipt/`）を Settings → Pages で確認する。まだ公開されていないときは GitHub 側のデプロイ状況を確認する。
6. AndroidのChromeで公開URLを開き、設定画面に「オフライン準備完了」と表示されることを確認する。Chromeメニューの「ホーム画面に追加」→「インストール」（表示名は端末により異なる）を選択する。アプリ内の追加ボタンが出る場合はそれも利用可能。
7. ホーム画面から起動し、機内モードにして再起動できるか確認する。

参考（公式）：https://docs.github.com/ja/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

### 必須ファイル
`index.html`, `style.css`, `app.js`, `templates.js`, `renderer.js`, `storage.js`, `logger.js`, `manifest.webmanifest`, `sw.js`, `icons/icon-192.png`, `icons/icon-512.png`, `icons/maskable-512.png`。相対パスを変更しないこと。HTMLファイル単体をファイルアプリから開くだけではES ModulesやPWAは正常動作しません。

## 使い方
1. 名簿タブで家族の名前を2名以上登録。
2. 作成タブで書類種類、日付、両者の名前、金額を選択・入力。明細入力の場合は各項目名と金額を入れる。
3. 必要に応じて内容・備考・種類別の任意項目を追加し、本文を編集する。
4. デザインを選び、プレビューを確認する。文字サイズや余白なども変更可能。
5. 「PNG保存」でダウンロード。Luck Jingleの画像印刷機能で保存したPNGを選び、幅に合わせて印刷する。アプリの画面名はバージョンによって異なるため、画像／写真を選ぶ機能を使用する。
6. 「文章コピー」で全文コピー。自動コピーが制限された場合は全文欄から手動コピー。
7. 新規作成を押すと確認の後、下書きだけ初期化する。

## 保存とプライバシー
下書き1件、名簿、定型文、デザイン設定をlocalStorageに保持する。発行履歴は作らない。PNGダウンロード先やLuck Jingleの履歴は別管理。ブラウザデータ消去・ストレージ制限で消える可能性がある。設定のJSONバックアップを定期的に取ること。バックアップは暗号化されないので公開・共有に注意。ツールは入力値をネット送信しないが、ホストは通常のページアクセス情報を受け取る場合があり、印刷アプリのデータ処理は別途そのアプリに依存する。

## 問題が起きたら
設定 → 動作ログでコピーまたはTXT出力。ログは起動中のみ最大1000件、入力した名前・金額・文章はログに含めない。端末とAndroid/Chrome/Luck Jingleのバージョン、問題が発生した操作、ログを確認する。ログの「DOWNLOAD_REQUESTED」はブラウザへのダウンロード要求であり、端末の保存完了を保証しない。

初回に確認してほしいこと：ホーム画面からの起動、オフライン起動、PNG保存、Luck Jingleへの読込、S1の印刷幅・文字の見え方、全文コピー。画像幅384pxは暫定で実機未検証。長い画像はLuck Jingleや端末によって制約される可能性あり。文字のつぶれ等はデザイン設定で調整可能。画像幅変更が必要な場合はプログラム修正が必要。

## 検証状況
Node.js 22で構文チェックと8グループの単体テストに合格（`node tests/unit.mjs`）。Canvas・localStorageは模擬環境。検証環境のブラウザ管理ポリシーにより実ブラウザでのページ読込が拒否されたため、UI操作・実PNGダウンロード・クリップボード・PWAインストール・オフライン再起動は未検証。Android/Luck Jingle/S1実機も未検証。詳細は TEST-RESULTS.txt。

将来の更新：オフラインキャッシュを更新する場合は `sw.js` の CACHE 名をバージョンに合わせて変更する。更新後はアプリを閉じて再起動する。家族間の簡易記録用で、法的・税務的要件を保証しない。
