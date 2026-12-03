
# レポート用Webアプリケーションの設計

## 1. 開発するシステムの概要

本システムでは，プロ野球に関連する情報を管理するために，
野球選手管理システム，プロ野球球場管理システム，
プロ野球球団管理システムの3つを開発する．

それぞれのシステムにおいて，データの一覧表示，詳細表示，
追加，変更，削除を行えるようにする．

## 2. 野球選手管理システム

### 2.1 システムの対象

野球選手の所属球団やポジション，背番号などの情報を管理する．

### 2.2 スキーマ

| 項目名 | 変数名 | データ型 |
| --- | --- | --- |
| ID | id | Number |
| 選手名 | name | String |
| 所属球団 | team | String |
| ポジション | position | String |
| 背番号 | number | Number |
| 年齢 | age | Number |
| 投打 | throwbat | String |

### 2.3 表示内容

一覧画面ではID，選手名，所属球団を表示する．
選手名を選択すると詳細画面に移動し，全項目を表示する．

## 3. プロ野球球場管理システム

### 3.1 システムの対象

プロ野球で使用される球場の所在地や収容人数などの情報を管理する．

### 3.2 スキーマ

| 項目名 | 変数名 | データ型 |
| --- | --- | --- |
| ID | id | Number |
| 球場名 | name | String |
| 所在地 | location | String |
| 使用球団 | team | String |
| 収容人数 | capacity | Number |
| 開場年 | year | Number |
| グラウンドの種類 | ground | String |

### 3.3 表示内容

一覧画面ではID，球場名，所在地を表示する．
球場名を選択すると詳細画面に移動し，全項目を表示する．

## 4. プロ野球球団管理システム

### 4.1 システムの対象

プロ野球球団の所属リーグや本拠地球場などの情報を管理する．

### 4.2 スキーマ

| 項目名 | 変数名 | データ型 |
| --- | --- | --- |
| ID | id | Number |
| 球団名 | name | String |
| 所属リーグ | league | String |
| 本拠地球場 | stadium | String |
| 監督名 | manager | String |
| 創設年 | year | Number |
| 日本一回数 | championships | Number |

### 4.3 表示内容

一覧画面ではID，球団名，所属リーグを表示する．
球団名を選択すると詳細画面に移動し，全項目を表示する．


## 5. ページ遷移

### 5.1 野球選手管理システム

```mermaid
flowchart TD
    A[メニュー画面] --> B[野球選手一覧]
    B --> A
    B --> C[選手詳細画面]
    C --> B
    B --> D[選手新規登録画面]
    D --> E[新規登録処理]
    E --> B
    D -->|キャンセル| B
    C --> F[選手編集画面]
    F --> G[更新処理]
    G --> B
    F -->|キャンセル| C
    C --> H[選手削除確認画面]
    H --> I[削除処理]
    I --> B
    H -->|キャンセル| C
```

### 5.2 プロ野球球場管理システム

```mermaid
flowchart TD
    A[メニュー画面] --> B[球場一覧]
    B --> A
    B --> C[球場詳細画面]
    C --> B
    B --> D[球場新規登録画面]
    D --> E[新規登録処理]
    E --> B
    D -->|キャンセル| B
    C --> F[球場編集画面]
    F --> G[更新処理]
    G --> B
    F -->|キャンセル| C
    C --> H[球場削除確認画面]
    H --> I[削除処理]
    I --> B
    H -->|キャンセル| C
```

### 5.3 プロ野球球団管理システム

```mermaid
flowchart TD
    A[メニュー画面] --> B[球団一覧]
    B --> A
    B --> C[球団詳細画面]
    C --> B
    B --> D[球団新規登録画面]
    D --> E[新規登録処理]
    E --> B
    D -->|キャンセル| B
    C --> F[球団編集画面]
    F --> G[更新処理]
    G --> B
    F -->|キャンセル| C
    C --> H[球団削除確認画面]
    H --> I[削除処理]
    I --> B
    H -->|キャンセル| C
```

### 5.4 ページ遷移の説明

メニュー画面から，各システムの一覧画面へ移動する．
一覧画面から対象のデータを選択すると，詳細画面へ移動する．

新規登録は一覧画面から行い，編集および削除は詳細画面から行う．
削除時には確認画面を表示し，誤操作によるデータの削除を防止する．

新規登録，更新，削除の各処理が完了した後は，
一覧画面へ戻り，処理結果を確認できるようにする．

## 6. URLの設計

| 機能 | メソッド | 野球選手 | プロ野球球場 | プロ野球球団 |
| --- | --- | --- | --- | --- |
| 一覧表示 | GET | /baseball | /stadium | /team |
| 詳細表示 | GET | /baseball/:number | /stadium/:number | /team/:number |
| 新規登録画面 | GET | /baseball/create | /stadium/create | /team/create |
| 新規登録処理 | POST | /baseball | /stadium | /team |
| 編集画面 | GET | /baseball/edit/:number | /stadium/edit/:number | /team/edit/:number |
| 更新処理 | POST | /baseball/update/:number | /stadium/update/:number | /team/update/:number |
| 削除確認画面 | GET | /baseball/delete/:number | /stadium/delete/:number | /team/delete/:number |
| 削除処理 | POST | /baseball/delete/:number | /stadium/delete/:number | /team/delete/:number |

## 7. 開発環境

- 使用言語：JavaScript，HTML
- 実行環境：Node.js
- フレームワーク：Express
- テンプレートエンジン：EJS
- データ管理：JavaScriptの配列
- バージョン管理：Git，GitHub
