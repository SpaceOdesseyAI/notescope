# NoteScope — App Store 上架资料包（v7，2026-12-02 更新，取代 v1；ASO 于 2026-12-02 晚强化）

> 给朋友手动上传用的完整资料。英文文案可直接粘贴进 App Store Connect；
> 中文是给 Xin 和朋友看的说明，不要提交。方括号 [ ] 内是待填项。
> ⚠️ 重要前提：本包文案按“AI 拍照自动识别”来写，但视觉后端代码目前**尚未部署上线**
> （App 里的 `BACKEND_URL` 还是空占位，空值时走手动核对）。提交前必须先部署后端
> （见 `notescope-backend-2026-12-02/`）、填好 `BACKEND_URL`、拿真钞实测通过，
> 否则把第 3 节描述里的 AI 段落换成第 11 节的手动版备用文案，不要虚假宣传。
> 隐私政策已按照片上传识别改好（见本包隐私政策草稿 v8），不要再用旧版“照片不上传”的说法。
> ASO 强化说明：本版名字、副标题、宣传语、四地关键词栏全部逐字数过（见第 2 节），
> 副标题不再重复名字里的词；关键词栏零重复词、零竞品品牌词。

## 0. 本包文件清单

- 本文件：上架文案 + ASO 方案（名字、副标题、关键词、描述、截图 brief、图标 brief、订阅、审核备注）
- `banknote-app-store-handoff-2026-12-02.md`：交接说明（2026-12-07 已按最新事实更新）
- `banknote-app-privacy-policy-2026-12-02.md`：隐私政策草稿 v8（六个地区 + 服务器地址待填项）
- `notescope-backend-2026-12-02/`：视觉识别后端代码（Gemini 3.5 Flash Lite，代码已成、尚未部署）+ 部署说明（优先部署到海外服务器，见后端 README 顶部的说明；技术同事自有服务器连不上 Google，不能直接在上面部署）。**不要部署旧的 `vision-backend/` 草稿**（模型已不可用、只有 27 条美国目录、响应格式与 v8 App 不匹配）

---

## 1. App 基本信息（填进 App Store Connect）

| 字段 | 内容 | 备注 |
|---|---|---|
| App 名称（30 字符） | `NoteScope: Banknote Identifier` | 正好 30 字符，品牌 + 最热通用词 |
| 副标题（30 字符） | `Snap, Identify & Collect` | 24 字符；**只改商店副标题，App 内副标题仍是 `Banknote Identifier`** |
| Bundle ID | [Xin 的账号上新建，朋友作为团队成员操作] | Xin 的个人账号上新建 |
| SKU | [朋友填写，如 `notescope-ios-001`] | 任意唯一值 |
| 主分类 | Reference | NoteSnap、CoinSnap 同类 |
| 次分类 | （可选）Utilities | 朋友自定，可不填 |
| 年龄分级 | 4+ | 无不适宜内容 |
| 价格 | 免费下载 + App 内购买 | 见第 7 节订阅 |
| 版权 | © 2026 [Xin 的真实姓名] | 按 Xin 的个人账号主体填 |
| 开发者/卖家名 | [Xin 填写，真实姓名] | 个人账号显示真实姓名；上架主体是 Xin 个人 |
| 联系邮箱 | [Xin 填写] | 公开客服邮箱 |
| 支持网址 | [朋友填写] | 可先用隐私政策同域名下的支持页 |
| 隐私政策网址 | [朋友填写，挂到公开链接] | 见 v8 隐私政策草稿（六个地区版） |
| 主要语言 | English (U.S.) | 面向美国、英国、加拿大、澳大利亚、新西兰和欧元区英语用户，App 全站英文 |

## 2. ASO 核心：名字、副标题、宣传语、关键词（已逐字数过，程序校验）

**上架后 App Store 搜得到你的词，几乎只来自这四处：名字、副标题、关键词栏、IAP 显示名。**
描述不参与搜索排名，只负责把点进来的人转化成下载，所以描述写给人看，关键词写给搜索看。
宣传语也不参与排名，只影响转化。

**苹果关键词栏的真正规则（本版按这条写）：** 关键词栏是按词袋索引的——苹果把
名字、副标题、关键词栏里的词拆成单个词去匹配搜索。**同一个词出现两次，第二次完全浪费。**
所以本版四组关键词栏满足三条硬规则：① 每个词在名字 + 副标题 + 该地关键词栏里只出现一次；
② 不用任何竞品品牌词；③ 逗号后不加空格（空格也占字符）。每组都用程序数过字符数和重复词。

| 字段 | 内容（直接粘贴） | 字符数 / 上限 |
|---|---|---|
| App 名称 | `NoteScope: Banknote Identifier` | 30 / 30 |
| 副标题 | `Snap, Identify & Collect` | 24 / 30 |
| 宣传语 Promotional Text | `Snap a banknote, get its value in seconds — US, UK, Canada, Australia, NZ & Eurozone. Same note, same price, every time. 3 days free, then $6.99/week.` | 150 / 170 |
| 关键词 Keywords（en-US） | `paper money value,old currency price,star note checker,bill scanner,serial number,coin worth,antique` | 100 / 100 |

**为什么这样排（给朋友和 Xin 的说明）：**

- 名字里完整装下 `banknote identifier`——这是这个品类目前最热的词，NoteSnap 靠它排第一。
  `NoteScope: Banknote Identifier` 正好 30 字符，一个不多。
- **副标题是本版最大的一处改动。** 旧版副标题是 `Banknote Identifier`，和名字一字不差，
  两个词都被苹果忽略，等于白白扔掉 30 字符的索引位。新版 `Snap, Identify & Collect`
  三个词全是新词：`identify` 命中“identify banknote / identify old money”这类动词搜索，
  `collect` 命中收藏意图，`snap` 是拍照动作词。注意：这只是商店页副标题，
  App 打开后的界面副标题仍是 `Banknote Identifier`，不用改 App。
- 关键词栏（en-US）16 个不重复的词，覆盖的搜索组合远不止 7 个短语：
  `paper money value`（纸币价值）、`old currency price`（旧钞价格）、
  `star note checker`（星标券查询，收藏圈高频词）、`bill scanner`（扫钞工具，
  对标竞品 “Dollar Bill Scanner”“Banknote ID: Currency Scan AI” 的叫法）、
  `serial number`（序列号，Bank of England 官方页确认这是收藏者最关注的特征之一）、
  `coin worth`（`coin` 借相邻大流量词——CoinSnap 是 Reference 类目 Top 5，
  很多用户搜 coin 词时也有纸币要查；`coin` + `value`/`price` 还能拼出 `coin value`、`coin price`）、
  `antique`（古董收藏流量，AntiqSnap 已验证这个人群存在）。
  因为是按词袋匹配，`money scanner`、`currency collector`、`old money`、`rare banknote`
  这些组合不用逐字写进栏里也能命中——词都在栏里。
- **旧版关键词栏的两处浪费已修掉：** 旧版里 `money` 出现两次（`paper money value` +
  `money scanner`）、`currency` 出现两次（`old currency price` + `currency collector`），
  重复的词不产生任何排名。新版本 16 个词零重复。
- **绝对不要放的词**：`notesnap`、`coinsnap`、`banksnap`、`notevalue` 等竞品品牌词。
  苹果审核指南 2.3.7 明确禁止在名字、副标题、关键词里用别家 App 的名字和商标词，
  轻则关键词被静默删除，重则被竞品投诉、下架。
- 关键词栏、名字、副标题提交后**只有发新版才能改**；宣传语和描述随时可改，不用发版。
  所以这四项要一次定准，上架后靠下载量和评分去冲排名，而不是频繁改词。

### 2.1 分地区关键词栏（App Store Connect 里每个语言各填一组）

同一个 App 在不同英语地区可以填不同的关键词栏——不利用等于白扔三个地区的流量。
每组都按同一规则数过：≤100 字符、零重复词、不重复该地名字/副标题里的词、无竞品品牌词。
en-US 用上表那组；以下三组在 App Store Connect 的 English (U.K.)、English (Canada)、
English (Australia) 语言页里分别填写（描述、截图等其他内容可沿用 en-US）：

| 地区 | 关键词栏（直接粘贴） | 字符数 / 上限 |
|---|---|---|
| en-GB 英国 | `old pound note value,paper money price,star serial,rare worth,queen elizabeth,british currency,fiver` | 100 / 100 |
| en-CA 加拿大 | `old canadian bill,dollar value,paper money price,devils face,star note,rare serial,french,asterisk` | 98 / 100 |
| en-AU 澳大利亚 | `old australian pound,paper money value,polymer star note,price guide,rare serial,shilling,worth,cash` | 100 / 100 |

- **en-GB：** `old pound note`（旧英镑钞）、`fiver`（5 英镑俗称，Bank of England 官方页也用这个词）、
  `queen elizabeth`（伊丽莎白二世时期钞是英国收藏主力）、`british currency`。
- **en-CA：** `devils face`（1954 年“魔鬼脸”是加拿大最著名的收藏版别，真实成交可达数千美元）、
  `asterisk`（加拿大替换券用星号标记，收藏圈叫 asterisk note）、`french`（1935 年英法双语版别）、
  `old canadian bill`（加拿大用户口语里钞票叫 bill 不叫 note）。
- **en-AU：** `polymer`（澳大利亚发明了塑料钞，首版塑料钞是收藏热点）、
  `old australian pound`（1966 年改制前的澳镑）、`shilling`（先令，十进制前币制）、
  `price guide`（估价指南类搜索）。
- 三组都故意不用 `banknote` / `identifier`（名字里已有，重复浪费），不用 `snap` / `identify` /
  `collect`（副标题里已有）。

## 3. 应用描述 Description（直接粘贴，约 2,600 字符 / 上限 4,000）

> Found an old banknote at a flea market or estate sale and wondering if it's worth buying?
>
> Snap a photo with NoteScope and get a clear answer in seconds: what it is, when it was issued, and what it's worth — a reference price range, not a made-up single number.
>
> **Why collectors choose NoteScope:**
>
> • **Same note, same price — every time.** Prices come from our own verified price library, not from the AI guessing a new number on every scan. Scan the same note twice, ten times, you get the same range.
> • **A dealer buy range, not just an average.** We show you what a dealer would actually pay for it (typically 60–75% of the midpoint), so you can decide before you spend. If the asking price is above the dealer range, you'll know.
> • **Clear trial terms, no surprises.** 3 days free, then $6.99/week, or $39.99/year with a 7-day free trial. Cancel anytime in iPhone Settings — at least 24 hours before your trial ends and you won't be charged.
> • **If we're not sure, we don't guess.** Low-confidence results show you the top candidates and let you confirm — instead of confidently naming the wrong variety.
> • **Six regions, one app.** Banknotes from the US, UK, Canada, Australia, New Zealand and the Eurozone — 155 verified entries, each with a real price range.
> • **Star notes and fancy serial numbers flagged**, so you don't miss the rare ones.
> • **Collection tracking:** what you found, its serial number, and your collection's total reference value.
>
> Built for the flea market, the antique fair, and the estate sale — for anyone who has ever held an old bill and asked, "Is this worth anything?"
>
> Prices are reference ranges, not a formal appraisal or authentication. Actual market value depends on condition, rarity, and the buyer. Always confirm with a qualified dealer before buying or selling.
>
> Two plans: $6.99/week with a 3-day free trial, or $39.99/year with a 7-day free trial (Best Value — save 89% vs weekly). Both auto-renewing. Cancel at least 24 hours before your trial ends to avoid being charged. Free users get 3 identifications; trial users get 10 per day; paid subscribers are unlimited. Manage or cancel anytime in iPhone Settings > your name > Subscriptions. Refunds are handled by Apple.

**描述写作原则（不要改坏）：** 第一句必须是用户场景（跳蚤市场捡到旧钞），
前三行必须出现核心卖点（拍照出价、同一张钞结果不变、币商收购价）；
“Why collectors choose NoteScope” 这段是本版重点——把四个对标竞品的差异点
（结果一致、币商收购价、试用规则写清楚、认不准不瞎猜给候选）一条一条写出来，
每条都是一句可验证的承诺，不写竞品名字（商店文案里不要出现别家品牌词，审核指南 2.3.7）；
不写“覆盖 3 万种/100+ 国家”（我们是 155 条目录、覆盖美英加澳新 + 欧元区 6 个区域）、不写“AI 自动鉴定/认证”
（我们给的是参考价，不是鉴定）；价格免责句必须保留。

### 3.1 对标差异点对照表（只给 Xin 和朋友看，**不要提交进商店**）

| 差异点 | NoteScope（我们） | NoteSnap（对标） | 用户评价来源 |
|---|---|---|---|
| 同一张钞重复扫描 | 同一张照片每次返回同一区间（价格只查自有价格库，模型不编价） | 用户多次投诉：同一张钞扫两次，价格差好几倍 | 2026-11-27 评价研究：NoteSnap 近期 1–3 星评价中 41/128 提到收费/价格问题；同钞不同价是高频投诉 |
| 给价方式 | 参考价区间 + 中位价 + 币商收购价区间（中位价的 60–75%） | 只有一个平均价，没有币商收购价 | 同上 |
| 试用规则 | 试用天数、价格、取消路径（设置里随时取消，提前 24 小时不收费）写在订阅页和描述里 | 试用自动续订难取消是该品类最响的投诉（Top 12 硬币类 App 共 93 条相关差评） | 同上 |
| 认不准时 | 给前三名候选 + 手动确认，不瞎猜 | 认错版别/品级是高频投诉 | 同上 |
| 覆盖范围 | 155 条，6 个区域（美英加澳新 + 欧元区），每条有来源和品相分档 | 宣称 1 万多种、190+ 国家（其自有说法，未验证） | NoteSnap 商店页自述 |
| 价格 | 年费 $39.99（7 天试用），周费 $6.99（3 天试用） | 年费 $29.99（7 天试用），周费 $5.99 | 2026-12-02 美国区 App Store 核查 |

**定价说明：** 我们年费比 NoteSnap 贵 $10，周费贵 $1——这是有意为之，不降价。
商店文案里不写“比 NoteSnap 贵/便宜”，只写我们自己的价值（上面四条差异点 + 六区域覆盖），
让用户自己判断这 $10 值不值。朋友在 ASO 时也不要拿价格去对标，只推差异点。

## 4. What's New（首次上架版，直接粘贴）

> First release: snap a photo to identify collectible banknotes from the US, UK, Canada, Australia, New Zealand and the Eurozone and get a clear reference price range — plus a dealer buy range, so you can decide before you spend. Same note, same price, every time.

## 5. 六张截图 brief（6.5 英寸 1284×2778 必备；5.5 英寸 1242×2208 也做一套）

截图是下载转化率最高的因素之一。顺序按用户决策流程排，不要按功能重要性乱排。
每张图一个大标题 + 一句小字，标题字号要大，手机上缩略图也能看清。
截图从原生 TestFlight 版（`notescope-uniapp-2026-12-07/` 打包）里实拍（真机截屏，不要用设计稿冒充），按下面 brief 截：

**图 1 — 拍照页**
- 大标题：`Snap it. Know it.`
- 小字：`AI identifies your note in seconds.`
- 画面：取景框对准一张 2 美元钞票（1928 年红印版，与英文版简介一致），四个角对齐（v8 已有取景框）。

**图 2 — 结果规格表（差异点：价格来自核实价格库，不是每次重新猜）**
- 大标题：`A clear answer, not a guess.`
- 小字：`Prices from our verified library — never a new guess each time.`
- 画面：1928 年 $2 红印券的结果规格表，参考价 $95–$175 可见。

**图 3 — 币商收购价（核心差异点：贵有贵的道理之一）**
- 大标题：`Know before you buy.`
- 小字：`See what a dealer would pay — not just an average price.`
- 画面：价格区，币商收购价区间高亮（$78–$98 示例）。

**图 4 — 结果一致性（核心差异点：贵有贵的道理之二）**
- 大标题：`Same note. Same price.`
- 小字：`Repeat scans never change the range — prices come from our verified library, not a new guess each time.`
- 画面：同一张钞两次扫描，结果区间完全一致，两张结果上下叠放（SCAN 1 在上、SCAN 2 在下）。

**图 5 — 收藏**
- 大标题：`Your collection, organized.`
- 小字：`Serial numbers, dates, total reference value.`
- 画面：收藏列表，缩略图 + 序列号 + 日期 + 顶部总数。

**图 6 — 覆盖范围（核心差异点：贵有贵的道理之三）**
- 大标题：`Six regions. One app.`
- 小字：`US, UK, Canada, Australia, NZ & Eurozone — 155 verified entries.`
- 画面：六个地区的列表（每行国旗 + 地区名 + 代表钞票），下方琥珀色横幅写 155 verified entries。

**六张图的价值故事（按顺序讲给用户听）：** 拍得快（图 1）→ 答案清楚（图 2）→
买之前先知道币商肯出多少钱（图 3）→ 同一张钞每次结果不变（图 4）→
收藏整理好（图 5）→ 六个地区都能用（图 6）。
图 3、图 4、图 6 就是“比别人贵，但贵得有道理”的三张牌——针对竞品用户差评做的优化
（同钞不同价、只有平均价没有收购价）加上更广的覆盖范围。
截图里不要出现竞品名字、不要写“AI 认证/鉴定”，不要放与实际界面不符的假数据。

## 6. App 图标 brief（1024×1024 px，PNG，无圆角、无透明）

- 已锁定 **A 版**（2026-12-05 决定）：琥珀黄底，中央一个放大镜，镜片里一个大大的 $，一眼就能看出是“看钱、值多少钱”的工具。
- 不要文字、不要照搬竞品的图标构图。
- 成图已在包里：`notescope-icon/notescope-icon-a-appstore-1024.png`（1024×1024），直接用这张，不要再按旧描述重画。

## 7. 订阅设置（App Store Connect 里建，必须与文案完全一致）

| 字段 | 内容 |
|---|---|
| 订阅组名 | `NoteScope Premium` |
| 产品显示名（周） | `Unlimited Banknote Values — Weekly`（原 `NoteScope Premium Weekly` 可改；IAP 显示名也会被搜索索引，带 `banknote` + `values` + `unlimited` 三个可搜词；改显示名不用发新版） |
| 时长/价格（周） | 每周 $6.99 |
| 免费试用（周） | 3 天免费试用（Introductory Offer → Free Trial → 3 Days） |
| 产品显示名（年） | `Unlimited Banknote Values — Yearly`（同上） |
| 时长/价格（年） | 每年 $39.99（Best Value：按周付一年 $363.48，按年付省 $323.49，约 89% off） |
| 免费试用（年） | 7 天免费试用（Introductory Offer → Free Trial → 7 Days） |
| 自动续订 | 是；文案已写清“试用结束前 24 小时取消不收费，退款走 Apple” |
| 免费额度 | 免费用户可扫 3 次（后端强制），之后需订阅 |
| 试用额度 | 试用期间每天最多 10 次（后端强制），付费订阅后不限 |

⚠️ 审核时订阅价格、试用天数必须与 App 内文案和第 3 节描述完全一致，否则会被打回。
上架按苹果小企业计划（15% 抽成），已于 2026-12-05 提交申请，Apple 回执邮件已于 2026-12-05 11:14 到达，决定仍在审核中（结果发到 Xin 的 163 邮箱）：批下来之前按 30% 算。

## 8. 开发者信息清单（Xin 与朋友逐项填，打勾后才能提交）

- [ ] 开发者名（Xin 的真实姓名，与 Apple Developer 个人账号主体一致）
- [ ] 联系邮箱（公开客服邮箱）
- [ ] 支持网址（可公开访问；可先用隐私政策同域名下的简单支持页）
- [ ] 隐私政策网址（可公开访问；已按照片上传识别更新，挂公开链接）
- [ ] Bundle ID（新建 App 时生成，记下来给 Xin）
- [ ] SKU（如 `notescope-ios-001`）
- [ ] 银行/税务信息（收款用；否则订阅收入无法到账）
- [ ] 订阅已建：两档（周 $6.99/3 天试用；年 $39.99/7 天试用），与文案一致
- [ ] 年龄分级问卷已答（预期 4+）
- [ ] 截图 6.5 英寸 + 5.5 英寸两套已上传（按第 5 节）
- [ ] 图标 1024×1024 已上传（按第 6 节）
- [ ] App 名已在 App Store Connect 核过可用（NoteScope），商标未查

## 9. 给苹果审核员的备注 App Review Notes（粘贴进 App Store Connect）

> NoteScope identifies collectible banknotes from a photo. The user takes a photo (or picks one from the library); our server identifies the note with a vision model (Google Gemini) and matches it against our own 155-entry catalog covering the US, UK, Canada, Australia, New Zealand and the Eurozone, then shows a reference price range and a dealer buy range. Prices are reference ranges only and are labeled as such in the app; the app does not claim to authenticate or appraise banknotes.
>
> No demo account is needed — the app works without sign-in. The first 3 identifications are free; trial users get 10 identifications per day; paid subscribers are unlimited. Two plans: $6.99/week with a 3-day free trial, or $39.99/year with a 7-day free trial. Trial terms are shown in the app before purchase, and cancellation is via iPhone Settings > Subscriptions.
>
> Test tip: use the in-app sample bills to see a full identify → price flow without a physical note.

## 10. 快速收录 ASO 计划（上架后 14 天，Xin 的积分墙资源用在这里）

目标：让 App Store 先把我们的词收录进来（有排名），再用下载量把排名推上去。
**先锁死一个规则：名字、副标题、关键词栏只有发新版才能改，v1.0 上架前必须按第 2 节定死。**
上架后 14 天内只动宣传语、描述、截图（这些随时可改），不动关键词。

**第 0 步 — 分地区提交（上架当天，5 分钟）：**
en-US 按第 2 节主表填；en-GB、en-CA、en-AU 三个语言页按第 2.1 节各填一组关键词栏。
不要只填 en-US——英国、加拿大、澳大利亚的收藏词和美国不一样，三个地区等于白送三组排名位。
主分类 Reference，次分类 Utilities；年龄 4+。

**第 1 步 — 上架即收录（第 0–3 天，不用做任何事，等审核通过）：**
名字、副标题、关键词栏里的词，审核通过后自动进入索引。我们的词分三层：
- 第一层（名字里，已有）：`banknote identifier`——最热、竞争最强，先求有排名，不求前三。
- 第二层（关键词栏）：`paper money value`、`old currency price`、`star note checker`、
  `money scanner`——中等热度、竞争低，是最先能进前 10 的词。
- 第三层（长尾组合词）：`star note` + `checker`、`fancy serial` 等收藏圈词——量小但意图极准，
  转化率高。

**第 2 步 — 冲词（第 3–10 天，积分墙定向推量）：**
每天给第二层词定向推少量下载（不要一天冲爆，分散到多天），同时在 App Store Connect
（App Analytics → 关键词/展示量）看每个词的展示量和排名变化。
先稳住 2–3 个第二层词进前 10，再带第一层词。不要同时推所有词，预算分散等于都没排名。

**第 3 步 — 看数据、换词（第 10–14 天）：**
- 有展示、没点击：改截图前两张（图 1、图 2 是转化关键）。
- 有点击、没下载：改描述前三行和宣传语。
- 有排名但掉得快：补评分（引导满意用户在 App 内评 5 星，不要买假评）。
- 关键词栏想换词必须发新版，所以第一版词定死后不要轻易动；先靠推量和评分打。

**衡量标准：** 上架 14 天内，至少 2 个第二层词进前 10，`banknote identifier` 有排名；
首月目标：试用转化带来第一笔订阅收入。

## 11. 备用文案（只有先上手动版才用；接通 AI 后不用）

如果提交时视觉后端还没接通，把第 3 节描述的前两段换成下面这段，其余不变。
（不要在 AI 没接通的情况下用第 3 节原文，那是虚假宣传，审核和用户都会找麻烦。）

> Found an old banknote at a flea market or estate sale and wondering if it's worth buying?
>
> Snap a photo with NoteScope, check the visible details — denomination, seal color, series year, and star note — and get a clear reference price range in seconds, not a made-up single number.
>
> Same note, same price. Every time you scan it, you get the same range.

## 12. ASO 强度自查清单（本包为什么算“强 ASO 版”）

提交前逐项打勾。任何一项不满足都先改文案再提交，不要带着弱项上架——名字、副标题、关键词栏
发版后才能改，v1.0 的错误要等 v1.1 才能修。

- [ ] **名字带品类第一词：** `NoteScope: Banknote Identifier`，30/30 字符，完整包含 `banknote identifier`（NoteSnap 靠这个词排第一；“money identifier”词下 NoteSnap 排第 2、另一竞品 “Banknote Identifier: Old Money” 排第 4，说明这个词族是品类主战场）。
- [ ] **副标题零重复：** `Snap, Identify & Collect`（24/30），三个词在名字里都不存在；旧版副标题与名字一字不差，两个词位是白扔的，已修掉。
- [ ] **关键词栏零重复词：** 四组（en-US/en-GB/en-CA/en-AU）每组都经程序校验：每个词在名字 + 副标题 + 该组关键词栏里只出现一次；逗号后无空格；无竞品品牌词。
- [ ] **关键词栏打满：** en-US 100/100、en-GB 100/100、en-CA 98/100、en-AU 100/100——留空的字符就是扔掉的排名位。
- [ ] **分地区关键词栏已填：** 四个英语地区各一组本地词（英国 `fiver`/`queen elizabeth`、加拿大 `devils face`/`asterisk`、澳大利亚 `polymer`/`shilling`），不是一套词全地区通用。
- [ ] **宣传语带转化词：** 150/170 字符，写清覆盖地区（US, UK, Canada, Australia, NZ & Eurozone）、核心卖点（Same note, same price）、试用（3 days free）——宣传语不参与排名，只负责点进来之后转化成下载。
- [ ] **IAP 显示名带可搜词：** `Unlimited Banknote Values — Weekly / Yearly`，IAP 显示名也会被搜索索引，`banknote` + `values` 是额外赚到的词位。
- [ ] **无竞品品牌词：** 名字、副标题、四组关键词栏、IAP 显示名里都没有 `notesnap`、`coinsnap`、`banksnap`、`notevalue`（审核指南 2.3.7）。
- [ ] **描述前三行是卖点：** 第一句是跳蚤市场场景，前三行出现拍照出价、同一张钞结果不变、币商收购价；不写“覆盖 3 万种/100+ 国家”（我们是 155 条目录、6 个区域），不写“AI 自动鉴定/认证”。
- [ ] **差异点写进了描述：** 第 3 节 “Why collectors choose NoteScope” 一段，四条对标差异点（结果一致、币商收购价、试用规则写清楚、认不准给候选不瞎猜）逐条可验证，六区域覆盖也写明；商店文案里不出现竞品品牌词（见 §3.1 对照表，只内部用）。
- [ ] **订阅与文案一致：** 两档价格、试用天数、次数限制（免费 3 次、试用每天 10 次、付费不限）与 App 内文案和第 3 节描述完全一致，否则审核打回。
- [ ] **截图顺序按决策流程：** 拍照 → 结果规格表 → 币商收购价 → 结果一致性 → 收藏 → 六地区覆盖；每张一个大标题，手机缩略图能看清。图 3、图 4、图 6 是“贵得有道理”的三张牌。

---
来源：2026-11-27/28 竞品与评价研究、2026-12-02 NoteSnap 上架截图与定价核查、
v8 App（NoteScope 名、iOS 原生标签栏界面、155 条六区域目录、两档订阅 + 次数限制）、
`notescope-backend-2026-12-02/`（Gemini 3.5 Flash Lite 识别后端，代码已成、尚未部署）。
本包 v7 文案不变，2026-12-03 仅按自有账号方案更新账户相关表述（上架主体改为 Xin 个人账号）。
名字仍需在 App Store Connect 核一次，商标未查。
小企业计划 15% 抽成已于 2026-12-05 提交申请，Apple 回执邮件已于 2026-12-05 11:14 到达，决定仍在审核中（结果发到 Xin 的 163 邮箱）。批下来之前按 30% 算。
