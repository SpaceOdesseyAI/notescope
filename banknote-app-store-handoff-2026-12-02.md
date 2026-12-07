# 纸币鉴别 App — 给朋友上架用的交接包（2026-12-07 已按最新事实更新）

2026-11-27 晚 Xin 选了 B 路线（先做真实识别再上架），
v2 当晚建成；2026-11-28 上午又按他的要求改成英文单屏 iPhone 版（v4）。
2026-12-02 当天确认的全部更新都已写进本版：App 名 **NoteScope**（主标题）
+ **Banknote Identifier**（副标题）；155 条六区域价格目录；AI 视觉识别后端代码
（尚未部署上线）；两档订阅 + 次数限制；隐私政策改成照片上传识别。
**2026-12-03 计划变更：朋友回复，建议 Xin 自己申请个人 Apple Developer 账号上架，
朋友作为团队成员帮忙做上架和后端部署。这取代了之前“用朋友账号上架”的计划——
卖家是 Xin 个人（$99/年由 Xin 出），小企业计划已于 2026-12-05 在 Xin 自己的账号上提交申请；
Apple 回执邮件已于 2026-12-05 11:14 到达，决定仍在审核中，结果发到 Xin 的 163 邮箱（批下后 15%，否则 30%）。**
朋友仍需在 App Store Connect 里核一次名字能不能用，商标未查。
v6 原包（Banknote Scout 名的 v5 及 v6）仍保留在同目录，仅作历史参考。

## 1. v8 现在到底是什么（已核实，2026-12-02）

- 当前版：2026-12-07 iOS 原生重做版（uni-app 工程 `notescope-uniapp-2026-12-07/`，打包以此为准），全站美式英文；底部标签栏 Scan / Collection / Settings，大标题、卡片式结果页与订阅页，全屏相机取景框；v8 网页预览版只作备份与后端冒烟测试。
- AI 识别优先：拍照后照片发给视觉识别后端（Gemini 3.5 Flash Lite，见第 2 节之二），
  后端只返回国家、面值、币种、系列年份、印章颜色、星标、版别、置信度；
  App 再按自带 155 条目录查价。认不准（置信度低、无匹配）或后端连不上时，
  自动退回手动核对——核对照片上可见的 4 个特征（面值、印章颜色、系列年份、
  是不是星标）+ 品相，多个候选列前 3 个及区别点让用户点选，目录里没有可手动
  输入年份和版别兜底，不会卡死。**后端尚未部署上线**：App 里的 `BACKEND_URL`
  还是空占位，空值时走手动核对。不要对外宣称 AI 已上线，直到后端部署 +
  真钞实测通过。
- 价格目录 155 条（2026-12-02 接进 App，来源见第 2 节第 2 项）：

  | 区域 | 条数 |
  |---|---|
  | 美国 | 27 |
  | 英国 | 23 |
  | 加拿大 | 25 |
  | 澳大利亚 | 20 |
  | 新西兰 | 22 |
  | 欧元区 | 38 |

  希腊德拉克马、葡萄牙埃斯库多：只显示识别结果，**暂无参考价**，绝不编价。
  欧元区星标/替换券：标出来请专家复核，**不自动给价**。
- 出价：参考价区间、中间价、币商收购价区间（中间价的 60%–75%），并注明
  "Prices are reference ranges, not a formal appraisal or authentication."
  同一张照片重扫结果不变（后端缓存 + 目录查价，不由模型定价）。
  示例：1928 年 $2 红印券 $95–$175、中间价 $130。
- 流程：打开 App 是 Scan 标签页，全屏相机取景框（带角标与对齐提示）+ 拍照按钮 + 相册入口；
  拍完照出结果页，结论（Verdict）移到顶部一眼可见，其下是照片、版别、规格表与价格区，底部是固定操作栏
  （保存到收藏、分享、再拍一张），都在拇指区。保存只显示一句 "Saved to Collection." 提示，不弹收藏弹窗；
  收藏只在底部标签栏的 Collection 页里看。按主流 iPhone（6.1–6.7 英寸，iPhone 14/15/16 系列）排版，
  触控目标至少 44pt，无横向滚动。
- 定价（两档，2026-12-02 已定，月付已取消）：

  | 档位 | 价格 | 免费试用 | 次数限制 |
  |---|---|---|---|
  | 每周 | $6.99/周 | 3 天 | 试用期间每天最多 10 次 |
  | 每年 | $39.99/年 | 7 天 | 试用期间每天最多 10 次 |
  | 免费 | $0 | — | 一共 3 次识别，用完必须开试用或订阅 |
  | 正式付费订阅 | — | — | 不限次数 |

  年卡在订阅页主推 “Best Value · Save 89%”：按周付一年 $363.48（$6.99 × 52），
  按年付 $39.99，省 $323.49，每周不到 $0.77。同一张照片重复查不重复扣次数。
- 试用规则（Xin 明确接受，写清规则即可保留自动续订）：两档都自动续订；
  3 days free, then $6.99/week / 7 days free, then $39.99/year;
  cancel at least 24 hours before your trial ends to avoid being charged;
  refunds handled by Apple; manage/cancel in iPhone Settings > your name > Subscriptions.

## 2. 离上架还差的事（按顺序）

1. **AI 视觉识别后端部署**：❌ 代码已于 2026-12-02 建成（见第 2 节之二），**尚未部署、
   尚未上线**。技术同事的自有服务器连不上 Google（地区限制），不能直接在上面部署；先用 OneKit 中转站做测试（见后端目录下的 `notescope-onekit-test-2026-12-07.md`：先确认模型对应关系、拿三张样张实测、小额试用；验证通过就用 OneKit，暂不买海外服务器。若验证不通过，再部署到海外服务器：Render 免费层，不用改代码；或租用的海外付费服务器，数十至约 100 元/年；若后端必须留在国内，改用通义千问，见后端目录下的 `notescope-qwen-swap-2026-12-07.md`，先拿三张样张实测）。
   把 Xin 于 2026-12-05 给技术同事的 Gemini Key 以环境变量填进服务器，再把 App 里的 `BACKEND_URL` 设为部署地址，
   然后拿真钞实测一遍 AI 流程。不要对外宣称 AI 已上线，直到部署 + 实测通过。
2. **价格来源**：⚠️ 155 条已接进 App（App 内 `notescope-uniapp-2026-12-07/utils/catalogue.js` 与 v8 各一份），来源见价格库文件（Xin 处留存，每条注明来源与日期）。
   上架前仍需定好谁来维护更新。已知缺口：希腊德拉克马、葡萄牙埃斯库多无价
   （App 只显示识别结果）；欧元区星标/替换券无可靠价表（App 标专家复核，不自动给价）。
3. **原生打包**：❌ 用 **Xin 自己的个人 Apple Developer 账号**出原生包（Bundle ID、签名、TestFlight 内测）。
   朋友尚未加为团队成员，待 Xin 在 App Store Connect 网页端发邀请（角色 App Manager，不要用 Admin）后由他操作打包上传。
   打包以 uni-app 原生工程 `notescope-uniapp-2026-12-07/` 为准（2026-12-07 iOS 原生重做版：原生标签栏 Scan/Collection/Settings、美式文案），用 HBuilderX 打包；v8 网页版不是打包用的代码，只作备份与后端冒烟测试。
4. **App Store Connect 订阅**：❌ 在 **Xin 自己的账号**后台建**两档**订阅，与文案完全一致，否则审核时文案
   与实际订阅对不上：每周 $6.99 + 3 天免费试用；每年 $39.99 + 7 天免费试用。
   订阅和收款都走 Xin 的账号。
5. **上架素材**：⚠️ 部分就绪。隐私政策草稿已按已定名 NoteScope 填好并按 AI 识别更新
   （见本目录 `banknote-app-privacy-policy-2026-12-02.md`：照片上传到 App 自己的识别服务器、
   由 Gemini 识别版别特征，识别后不存储；旧版“照片不上传”的说法已废止。开发者名 XinTong 与联系邮箱已填，
   生效日期与服务器地址待后端上线后填，再挂到可公开链接；朋友可帮忙确认）。
   仍缺：截图（6.5 寸等尺寸）、客服/支持链接、年龄分级。Xin 不熟悉上架流程，这几项要朋友确认由谁出。
6. **小企业计划**：已于 2026-12-05 在 Xin 自己的账号上提交申请；Apple 回执邮件已于 2026-12-05 11:14 到达，
   决定仍在审核中，结果发到 Xin 的 163 邮箱。批下来之前按标准 30% 抽成算，批下来后按 15% 算。

## 2 之二. AI 视觉识别后端（2026-12-02 更新 — 代码已成，尚未部署上线）

- **后端代码**：`notescope-backend-2026-12-02/`（`server.js` 单文件、零依赖 Node ≥ 18，
  另有 `package.json`、`.env.example`、`test-identify.js`、部署说明 `README.md`）。
  不要再部署旧的 `vision-backend/` 草稿：它默认模型是已不可用的 gemini-2.0-flash、
  只有 27 条美国目录、且响应格式与 v8 App 不匹配。
- **模型（已核实）**：**gemini-3.5-flash-lite**。`gemini-2.5-flash` 对新 Key 返回 404
  “no longer available to new users”，**不要用**。核实结果（2026-12-02，用已接入的
  Gemini Key 实测）：1928 B 美国 $2 红印券识别正确、置信度 1.0；1935 E 美国 $1 银元券
  星标券识别正确、置信度 0.99，两张都与目录对得上。
- **只认特征、不给定价**：后端只返回国家、面值、币种、系列年份、印章颜色、星标、
  版别、置信度；价格永远由 App 按自带 155 条目录查（美国 27、英国 23、加拿大 25、
  澳大利亚 20、新西兰 22、欧元区 38），模型和后端都不出价。同一张照片重扫返回
  同一份缓存结果，结果一致。
- **次数限制（后端按 App 传来的 client_id + plan 强制）**：免费 3 次（总计）、
  试用每天 10 次、付费不限。注意：用量计数可持久化到 JSON 文件（`USAGE_FILE`，独立运行默认 `./data/usage.json`），
  重启不丢失；这仍只是成本护栏、不是计费系统，App 端也要同样限流并弹订阅页。
- **部署后必须做的事**：按 `notescope-backend-2026-12-02/README.md` 先用 OneKit 中转站做测试（见后端目录下的 `notescope-onekit-test-2026-12-07.md`）；若验证不通过，再部署到海外服务器（Render 免费层或租用的海外付费服务器；技术同事自有服务器连不上 Google，不能直接在上面部署；若后端必须留在国内，改用通义千问，见 `notescope-qwen-swap-2026-12-07.md`）。
  把 Xin 于 2026-12-05 给技术同事的 Gemini Key 以**环境变量** `GEMINI_API_KEY` 填进服务器的环境变量
  （**绝不在代码、聊天或 App 里放 Key**；Xin 若轮换 Key 要同步更新服务器），
  然后把 App 里的 `BACKEND_URL` 常量设为后端地址（如 OneKit 测试地址，或 Render 部署后的地址 `https://<your-service>.onrender.com`），再拿真钞实测一遍 AI 流程。
  `BACKEND_URL` 为空时 App 自动退回手动核对，不会卡死。OpenRouter 中转已排除，不用；OneKit 正在测试，见 `notescope-onekit-test-2026-12-07.md`。
- **隐私政策已同步**：`banknote-app-privacy-policy-2026-12-02.md` 已改成“照片上传到
  App 自己的识别服务器、由 Gemini 识别版别特征，识别后不存储”；旧版“照片不上传”
  的说法已废止。仍需填好生效日期与服务器地址后挂公开链接（开发者名 XinTong 与联系邮箱已填）。
- **成本已复核（2026-12-03）**：Gemini 3.5 Flash Lite 官方价输入 $0.30/百万 token、
  输出 $2.50/百万 token，与原模型假设的 2.5 Flash 价格完全相同，单次约 $0.002/次。

## 3. 给朋友确认的事项清单（2026-12-03 已按自有账号方案更新）

- [x] Xin 已注册好**自己的个人** Apple Developer 账号（$99/年，Xin 出；2026-12-05 已通过审核，到期 2027-12-04）
- [ ] 把朋友加为团队成员（App Manager；待 Xin 在 App Store Connect 网页端发邀请，目前尚未添加）？
- [x] 小企业计划已在 Xin 的账号上提交申请（2026-12-05；Apple 回执邮件 2026-12-05 11:14 已到，决定仍在审核中，结果发到 Xin 的 163 邮箱；批下后 15%，否则 30%）
- [ ] 税务与银行信息是否已在 Xin 的账号上填好（收款前提）？
- [ ] 朋友是否愿意先做 TestFlight 内测，还是直接提审？
- [ ] 在 App Store Connect 核一次 **NoteScope** 这个名字能不能用（商标未查）。
- [ ] 部署 AI 识别后端（优先海外服务器，见第 2 节之二）+ 把 `BACKEND_URL` 填进 App。
- [ ] 在 App Store Connect 建**两档**订阅，与文案完全一致（周 $6.99/3 天试用；
      年 $39.99/7 天试用）。
- [ ] 原生打包、截图、客服/支持链接、年龄分级由谁出。
- 不再需要确认的旧事项（2026-12-03 方案变更后作废）：~~朋友的账号能否接这个 App~~、
~~朋友的账号已加入小企业计划~~——
  上架主体现为 Xin 个人账号。

## 4. App Store 文案草稿（英文，App 名已定 NoteScope）

主标题：**NoteScope**；副标题：**Banknote Identifier**（名字栏连写 NoteScope: Banknote Identifier 正好 30 字符，ASO 结构与 NoteSnap: Banknote Identifier 相同）。
已取代：Banknote Scout、Old Note Value——Xin 于 2026-12-02 改定 NoteScope，本包及隐私政策、微信草稿已同步改名。
已排除：NoteValue——已有同名同类 App “NoteValue: Banknote Scanner” 在售，见 2026-11-28 查重（`banknote-app-name-check-2026-11-28.md`）；NoteLens——App Store 已有同类 App “NoteLens: Banknote Value” 在售；BillCheck / BillScout——已被交账单、医疗账单类 App 占用，且 App Store 里搜 bill 出来的多是账单类 App。

- **副标题**：Banknote Identifier（已定，30 字符以内）。宣传语：Snap a banknote. Get a consistent value range.（放描述开头，不占副标题栏）
- **关键词（ASO 草稿）**：banknote identifier, paper money value, old currency price, collectible banknotes, currency collector
- **描述（开头，按 Xin 定的“主打准确可靠”）**：
  > Found an old banknote at a flea market or estate sale and wondering if it's worth buying?
  > Snap a photo and get a clear reference price range — the same note gives you the same range every time you scan it.
  > We show a range, not a single made-up price, and we tell you what a dealer would likely pay, so you can decide before you spend.
  >
  > • AI photo identification for banknotes from the US, UK, Canada, Australia, New Zealand and the Eurozone
  > • Consistent results on repeat scans, with confidence shown
  > • Collection tracking: what you paid, and your collection's total value
  > • Prices are reference ranges, not a formal appraisal or authentication.
  >
  > Free: 3 identifications. Weekly $6.99 with a 3-day free trial, or Yearly $39.99 with a 7-day free trial (Best Value — save 89% vs weekly). Both auto-renewing. Cancel at least 24 hours before your trial ends to avoid being charged. Manage or cancel anytime in your Apple ID subscription settings. Refunds are handled by Apple.
- **注意**：上架前必须把两档订阅（周 $6.99/3 天试用、年 $39.99/7 天试用）与 App Store Connect 里实际建的订阅完全对上；文案里的价格、试用天数如有改动，两处一起改。
  不要在文案里写“覆盖 100+ 国家”——v8 目录是 155 条、覆盖美英加澳新 + 欧元区 6 个区域；
  希腊德拉克马、葡萄牙埃斯库多只有识别、暂无参考价，欧元区星标/替换券请专家复核。
  “AI 自动识别”只有在后端部署 + 真钞实测通过后才能写，在此之前仍按手动核对版写。

## 5. 竞品锚点（2026-11-27 竞品报告，供定价/文案参考）

- iOS 头部：NoteSnap — Google Play 4.4 星、约 6,680 条评价、50 万+下载；App Store 4.6 星、仅 382 条评分。纸币细分比硬币小得多，别在首版宣称覆盖 100+ 国家。
- Android 头部：BankSnap。
- 用户最烦的三点：试用自动续订难取消、同一张币多次结果差很多、认错版别。v8 已针对后两点做了设计（重扫结果不变、前 3 候选 + 手动兜底），第一点按 Xin 的决定保留自动续订但写清规则。
- 竞品定价参考（2026-12-02 核查）：NoteSnap 每周 $5.99、年费 $29.99（7 天试用）、白金版 $49.99；CoinSnap 每周 $5.99、每月 $12.99、每年 $39.99–$69.99（7 天试用）。NoteScope 的周 $6.99 / 年 $39.99 落在这个区间内。

## 6. 下一步（后端上线后实测）

v8 已于 2026-12-03 在 Xin 手机上用真纸币实测过（后端未部署，走手动核对，表现正常）。后端部署上线后，用真钞再测一次 AI 识别，只看 3 件事：
1. 相机能不能正常打开、拍照顺不顺；
2. 核对面值/印章颜色/年份/星标/品相这一步顺不顺、按钮够不够大；
3. 拿的哪张真纸币、出的版别和价格对不对。

后端部署后另加一步实测：`BACKEND_URL` 填好后，拍真钞应走 AI 识别直接出结果
（认不准才退回手动核对），再确认价格仍来自目录、重扫结果不变。

实测通过后：Xin 把朋友加为团队成员（App Manager，网页端发邀请）→
把本包发给朋友（注册指南由 Xin 自己留存，不在这个包里），确认第 3 节的事项清单
→ 朋友部署后端 + 出原生包 + TestFlight + 建订阅 → 上架。

---
来源：2026-11-27/28 对话（Xin 定准确率主打、接受写清规则的自动续订、Apple 风格 UI、
选 B 先做真实识别、英文 + 美国用户习惯、主流 iPhone 单屏流程）、
`workspace/research_notes/banknote-app-reviews-20261127-0940/report.md`、
`workspace/space-versions/zhi-bi-jian-bie-2/v4/tree/index.html`（2026-11-28 核查：有 getUserMedia
后置相机、27 条目录、单屏流程）及 v4 version.json；2026-12-02 对话（定名 NoteScope、
155 条六区域目录、AI 视觉后端 gemini-3.5-flash-lite 实测通过、两档订阅 + 次数限制、
隐私政策改照片上传识别）、`notescope-backend-2026-12-02/README.md`、
`price-libraries-uk-ca-au-nz-2026-12-02.md`、`price-libraries-eurozone-2026-12-02.md`；
**2026-12-03 朋友回复：建议 Xin 自己申请个人 Apple Developer 账号，朋友作为团队成员
帮忙上架和后端部署（取代朋友账号上架方案）**。旧版 v1 交接包内容已被本版取代，
v1 时的“原型、5 件事、A/B 待定”描述不再适用。
