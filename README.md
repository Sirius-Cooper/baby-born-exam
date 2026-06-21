# 个人育儿适配评估

这是一个纯静态网页，只需要 `index.html`、`styles.css`、`script.js` 就能运行。

## 本地预览

可以直接双击 `index.html` 打开，也可以在当前目录启动静态服务：

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

然后访问：

```text
http://127.0.0.1:4173/
```

## 发布成公开网址

推荐用 GitHub Pages：

1. 在 GitHub 新建一个公开仓库，例如 `baby-born-exam`。
2. 上传本目录里的全部文件。
3. 进入仓库 `Settings` -> `Pages`。
4. Source 选择 `Deploy from a branch`。
5. Branch 选择 `main`，目录选择 `/root`，保存。
6. 等待部署完成后，网址通常是：

```text
https://你的用户名.github.io/baby-born-exam/
```

如果你有自己的域名，可以在 Pages 设置里填写自定义域名，并按 GitHub 提示配置 DNS。
