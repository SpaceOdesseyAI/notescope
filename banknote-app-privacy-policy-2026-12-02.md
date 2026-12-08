# 隐私政策（草稿，2026-12-02，v8）— NoteScope

> 草稿状态：需朋友确认后才能上架使用。v8 只改了 v7 的两处问题，其余一字未动：
> 1. 开头“只做美国”改成六个地区（美国、英国、加拿大、澳大利亚、新西兰、欧元区），与 v8 App 的 155 条目录一致；
> 2. 第 1 节加了识别服务器地址待填项（后端部署后填写）。
> 已填：开发者名 XinTong、联系邮箱 andytx2192@gmail.com；仍待填：生效日期、服务器地址、政策托管链接（部署后填）。
> 不要直接提交本草稿；先把 [ ] 填好，再由朋友挂到可公开访问的链接上。
> App 名已定为 NoteScope（主标题）+ Banknote Identifier（App 内副标题），2026-12-02 由 Xin 定下；
> 商店页副标题已定为 `Snap, Identify & Collect`（2026-12-03 Xin 按“哪个更利于 ASO 就用哪个”定下，
> 因不重复名字里的词、多了 identify 和 collect 两个可索引词）。网上查重未见同名纸币 App，但网上查重不等于最终确认，
> 朋友须在 App Store Connect 核一次，商标未查。
> 本稿按 v8 的实际行为写：拍照后照片上传到 App 自己的识别服务器、由第三方视觉模型
> 识别版别特征（国家、面值、系列年份、印章颜色、星标），识别后不存储；价格只按 App
> 自带 155 条目录查，不由模型定价；收藏只存本机；不设账号；订阅走 Apple。
> 注意：后端目前尚未部署上线，服务器地址还是空占位；部署好、填好地址、拿真钞实测通过之前，不要提交。

---

# Privacy Policy for NoteScope

Effective date: [YYYY-MM-DD] · Last updated: 2026-12-02 (draft)

XinTong ("we", "us") operates NoteScope, a tool that helps you
identify collectible banknotes from a photo and see a reference price range.
Coverage: United States, United Kingdom, Canada, Australia, New Zealand, and the eurozone.

## 1. Photos — uploaded to our identification server, not stored after identification

When you take or choose a photo of a banknote, the photo is uploaded to our
identification server ([server / backend URL — to be filled in after deployment])
so a third-party vision AI service can read the visible features of the note —
country, denomination, series year, seal color, star note and variety — and
return them to the app. The app then looks up the reference price range in its
own built-in catalog; the model never sets a price. **Your photo is held in
memory only for the duration of that one identification request and is not
stored afterwards.** We do not keep a copy of your photo on our server, and we
do not share your photo with anyone except our third-party vision AI provider, solely to identify
the note. Photos you save to your in-app collection stay on your device only.

## 2. Information we do not collect

- We do not ask you to create an account, and we do not collect your name, email address,
  phone number, location, contacts, or device identifiers.
- We do not use advertising SDKs and we do not sell personal data.
- We do not collect payment information. Subscriptions and payments are processed by Apple
  through the App Store; Apple's own privacy terms apply to that transaction.

## 3. Locally stored data

Your saved collection (photos, identified variety, reference price range, and any price
you entered) is stored only on your device. Deleting the app deletes this data.
We cannot see, restore, or recover it for you.

## 4. Subscriptions

NoteScope offers two plans: $6.99/week with a 3-day free trial, and $39.99/year
with a 7-day free trial (Best Value). Free users get 3 identifications in total;
trial users get 10 identifications per day; paid subscribers are unlimited.
You can cancel at least 24 hours before your trial or billing period ends to avoid being
charged. Manage or cancel anytime in iPhone Settings > your name > Subscriptions.
Refunds are handled by Apple under its App Store policies.

## 5. Prices are reference ranges, not appraisals

Prices shown in the app are reference ranges for collectible banknotes, not a formal
appraisal or authentication. Actual market value depends on condition, rarity, and the
buyer. Always confirm with a qualified dealer before buying or selling.

## 6. Children

NoteScope is not directed at children under 13, and we do not knowingly collect
personal information from children.

## 7. Changes to this policy

If we change how the app handles data, we will update this policy and the effective
date above. Continued use of the app after a change means you accept the updated policy.

## 8. Contact

Questions about this policy: andytx2192@gmail.com
Developer: XinTong

---

## 中文对照（仅供 Xin 和朋友核对，不提交）

- 覆盖六个地区：美国、英国、加拿大、澳大利亚、新西兰、欧元区；照片上传到 App 自己的识别服务器
  （地址待部署后填写）、由第三方视觉模型识别版别特征，识别后不存储；
  模型不给定价，价格只按 App 自带 155 条目录查；收藏只存本机，删 App 即删数据。
- 不设账号，不收集姓名、邮箱、电话、位置、通讯录、设备标识；不用广告 SDK；不卖数据。
- 付款走 Apple，订阅分两档：$6.99/周（3 天试用）、$39.99/年（7 天试用，最划算）；
  免费 3 次、试用每天 10 次、付费不限；取消路径和退款规则按 Apple 的来。
- 价格是参考区间，不是正式鉴定/估价。
- 已填：开发者名 XinTong、联系邮箱 andytx2192@gmail.com；待填：生效日期、服务器地址、政策托管链接（后端部署上线后填）。
  朋友需确认这几项与 Apple Developer 账号上的主体一致，再挂到公开链接。
- 与 v7 的区别只有两处：开头覆盖范围由“美国”改成六个地区；第 1 节加了服务器地址待填项。
  其余条款、订阅价格、试用规则均未改动。
