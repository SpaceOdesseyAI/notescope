# 把代码推上 GitHub（私有仓库）

本地仓库已经建好并提交了（65 个文件，`main` 分支，`.env` 已排除，
里面只有占位符，没有真实密钥）。还差一步：创建一个私有仓库并推送。

## 1. 在 GitHub 上建私有仓库

1. 打开 https://github.com/new
2. Repository name 填 `notescope`（名字随便，建议就叫这个）
3. **Visibility 一定选 Private（私有）** — 代码不能公开
4. 不要勾选 "Add a README"、".gitignore"、"license"（本地已经有了）
5. 点 Create repository

## 2. 推送（在 notescope-github-2026-12-07 文件夹里执行）

```bash
git remote add origin https://github.com/<你的GitHub用户名>/notescope.git
git push -u origin main
```

推送时会要求登录 GitHub 账号（用户名 + Personal Access Token，不是登录密码）。

## 3. 加朋友进仓库

仓库页面 → Settings → Collaborators → Add people → 输入朋友的 GitHub
用户名，权限给 Write。这样他和技术同事都能拉代码、提更新。

## 4. 以后更新代码

```bash
git add -A
git commit -m "一句话写改了什么"
git push
```

对方更新前先 `git pull`，再改再推。

## 千万别做的事

- 不要把仓库改成 Public
- 不要把真实的 `GEMINI_API_KEY` 写进代码或 `.env` 提交上去，
  密钥只放服务器的环境变量里
- 填好密钥的 `.env` 文件不要发到聊天里、不要提交到仓库
