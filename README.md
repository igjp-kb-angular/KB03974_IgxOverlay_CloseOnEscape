# IgxOverlay: ESC キーを押下してオーバーレイを閉じる

IgxOverlay で表示したオーバーレイを、ESC キーの押下で閉じるサンプルです。
ボタンをクリックすると、`IgxOverlayService` でカードのコンポーネントをオーバーレイとして表示します。
オーバーレイの設定 (`OverlaySettings`) の `closeOnEscape` を `true` にすると、ESC キーで閉じられるようになります。

詳しい解説は、KB 記事「[IgxOverlay: ESC キーを押下してオーバーレイを閉じる](https://kb.jp.infragistics.com/?p=3974)」を参照してください。

## ポイント

- [src/app/home/home.ts](src/app/home/home.ts): `OverlaySettings` の `closeOnEscape` を `true` にして、`attach()` と `show()` に渡しています。最新版では、ESC キーの監視が `attach()` の時点で登録されるため、`show()` だけに渡しても閉じません。
- [src/app/my-dynamic-card/my-dynamic-card.ts](src/app/my-dynamic-card/my-dynamic-card.ts): オーバーレイとして表示するカードのコンポーネントです。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
