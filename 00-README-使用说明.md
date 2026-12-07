# NoteScope 上架包 — 使用说明（先读这页）

给朋友手动上传用的完整文件夹。按下面顺序做，不要跳步。

**2026-12-03 方案变更：上架主体改为 Xin 自己的个人 Apple Developer 账号**（朋友建议），
朋友作为团队成员帮忙做上架和后端部署。Xin 自己注册个人账号，$99/年由 Xin 出；小企业计划已于 2026-12-05 在 Xin 的账号上提交申请，Apple 回执邮件已于 2026-12-05 11:14 到达，决定仍在审核中，结果会发到 Xin 的 163 邮箱；批下后抽成 15%，否则按 30% 算。

## 文件夹里有什么

1. `notescope-app-store-metadata-EN.md` — **ASO 上架元数据英文版（重点，朋友直接用这份）**：名字、副标题、宣传语、四地关键词栏、应用描述、What's New、截图 brief、图标 brief、订阅设置、审核备注、14 天 ASO 计划、自查清单，全部英文、可直接粘贴进 App Store Connect。
2. `notescope-app-store-listing-pack-2026-12-02.md` — 上架文案包 v7 中文说明版（与英文版同一套元数据，含差异点对照表和写作原则，给 Xin 和朋友看说明用）：上架文案包 v7，名字、副标题、宣传语、四地关键词栏（第 2 节）、应用描述（第 3 节）、截图 brief（第 5 节）、图标 brief（第 6 节）、订阅设置（第 7 节）、审核备注（第 9 节）、ASO 强度自查清单（第 12 节）。英文文案直接粘贴进 App Store Connect。
3. `banknote-app-store-handoff-2026-12-02.md` — 交接说明（2026-12-07 已按最新事实更新）：产品现状、离上架还差的事、给朋友确认的事项。
4. `banknote-app-privacy-policy-2026-12-02.md` — 隐私政策草稿 v8（六个地区 + 服务器地址待填项）。
5. `notescope-backend-2026-12-02/` — AI 视觉识别后端代码（Gemini 3.5 Flash Lite，代码已写好、尚未部署）+ 部署说明（优先部署到海外服务器，见后端 README；技术同事自有服务器连不上 Google，不能直接在上面部署）。价格目录已在 App 内（155 条、美英加澳新 + 欧元区六区域），后端只做识别、不给定价。**不要部署旧的 `vision-backend/` 草稿**（模型已不可用）。
6. `notescope-uniapp-2026-12-07/` — **App 原生工程（2026-12-07 iOS 原生重做版，Vue 3 uni-app：原生标签栏 Scan/Collection/Settings、美式文案、155 条目录、两档订阅 + 次数限制、AI 识别流程与手动兜底；`BACKEND_URL` 为空占位，朋友部署后端后填入）。原生打包以此为准，见工程内 README。**
7. `notescope-app-v8.html` — App v8 网页预览版（单文件，含 155 条目录、两档订阅 + 次数限制、AI 识别流程与手动兜底；`BACKEND_URL` 为空占位）。只作后端冒烟测试和备份，**不是**打包用的代码。
8. `notescope-icon/` — 已锁定的 **A 版图标** 7 个尺寸（琥珀黄底、放大镜里大 $），App Store 用 `notescope-icon-a-appstore-1024.png`（1024×1024）。
9. `notescope-screenshots/` — 6 张 App Store 宣传图草稿（新版 iOS 原生风格），**不是真机截图**，按里面 README 在真机重拍。
10. `notescope-prd-2026-12-05.md`、`notescope-test-cases-2026-12-05.md` — 产品需求文档和约 70 条测试用例（给朋友的团队看产品背景、功能与交互）。
11. `notescope-launch-task-list-2026-12-05.md`、`01-待填项与验证清单-2026-12-05.md` — 五阶段上架任务清单和待填项清单。
12. `notescope-app-store-metadata-EN.docx` — 英文元数据 Word 版（与第 1 项同一套内容，可直接粘贴）。

> 注意：给朋友的微信草稿（`banknote-friend-message-draft-2026-12-02.md`）是 Xin 自己和朋友聊天的措辞，**不在这个包里**，只留在 Xin 这边。

## 操作顺序（朋友 + Xin）

1. **Xin 的个人 Apple Developer 账号已批准**（2026-12-05 获批，1 年期，2027-12-04 到期）。小企业计划已于 2026-12-05 在 Xin 的账号上提交申请，Apple 回执邮件已于 2026-12-05 11:14 到达，决定仍在审核中，结果会发到 Xin 的 163 邮箱；批下后抽成 15%，否则按 30% 算。剩下：把朋友加为团队成员——朋友尚未添加，待 Xin 在 App Store Connect 网页端发邀请，角色是 App Manager，并填好税务与银行信息。
2. Gemini Key 已接入并实测通过（Gemini 3.5 Flash Lite，两张样钞识别正确），后端代码也已写好。剩下三步：朋友的技术同事按 `notescope-backend-2026-12-02/README.md` 先用 Vankit 中转站做测试（见后端目录下的 `notescope-vankit-test-2026-12-07.md`：先确认模型对应关系、拿三张样张实测、小额试用；验证通过就用 Vankit，暂不买海外服务器。若验证不通过，再部署到海外服务器：Render 免费层不用改代码，或租用的海外付费服务器，数十至约 100 元/年。注意：技术同事自有服务器连不上 Google（地区限制），不能直接在上面部署；若后端必须留在国内，改用通义千问，见后端目录下的 `notescope-qwen-swap-2026-12-07.md`，先拿三张样张实测）、把 **Xin 于 2026-12-05 给他的 Gemini Key** 填进服务器环境变量 `GEMINI_API_KEY`（只放服务器环境变量，绝不进代码、不进仓库；Xin 若轮换 Key 要同步更新服务器），然后把部署好的地址填进 App 的 `BACKEND_URL`。
3. 拿真钞在手机上实测一遍 AI 识别流程（版别和价格是否对），通过后才算真通；`BACKEND_URL` 为空时 App 自动退回手动核对。
4. 朋友（作为 Xin 账号的团队成员）在 Xin 的账号上按上架文案包填 App Store Connect：名字、副标题、关键词（四组分地区关键词栏已数好，直接粘贴：en-US 主表 + en-GB/en-CA/en-AU 各一组）、描述、截图、图标、**两档订阅**（周 $6.99/3 天试用；年 $39.99/7 天试用，必须与文案一致）、银行税务。
5. 原生打包 → TestFlight → 提交审核 → 上架。
6. 上架后按文案包第 10 节做快速收录：先冲 `paper money value`、`old currency price`、`star note checker`、`money scanner` 这几个中热词进前 10，再带 `banknote identifier`。

## 待填项（都在文案包第 8 节打勾清单里）

开发者名（Xin 的真实姓名）、联系邮箱、支持网址、隐私政策网址、Bundle ID、SKU、银行/税务信息、截图、图标。
其中隐私政策里的开发者名 XinTong 与联系邮箱 andytx2192@gmail.com 已填，只剩生效日期与服务器地址（后端上线后填）。

## 特别提醒

- 文案包按“AI 拍照自动识别”来写，但后端尚未部署上线；提交前必须先部署后端、填好 `BACKEND_URL`、真钞实测通过，否则用文案包第 11 节的手动版备用描述。
- 隐私政策已按照片上传识别改好，不要再用旧版“照片不上传”的说法。
- 关键词栏提交后只有发新版才能改；第一版词定死后不要轻易动。
- 不要在名字、副标题、关键词里放竞品品牌词（如 notesnap），苹果会删词或下架。
- 名字仍需朋友在 App Store Connect 核一次可用，商标未查。
