# removeChild エラー修正

次のエラーへの対策を追加しました。

```text
Failed to execute 'removeChild' on 'Node':
The node to be removed is not a child of this node.
```

変更点:

- `index.html` に `translate="no"` と `notranslate` を追加
- Google翻訳によるDOM書き換えを抑止
- `React.StrictMode` を一旦解除
- 条件付きの生テキストノードを `<span>` で囲む

既にGitHubへ公開済みの場合は、修正版をpushした後、
ブラウザでスーパーリロードしてください。

Windows:
`Ctrl + F5`

Mac:
`Command + Shift + R`

翻訳拡張機能や文章置換拡張機能が有効な場合は、
対象サイトだけ無効にしてください。
