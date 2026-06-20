import { Article, ArticleCategory, ArticleStatus, Author } from '@/app/types';
import { extractToc, readingTime } from '@/app/lib/utils';

const defaultAuthor: Author = {
  id: 'author-1',
  name: 'KnowledgeHub Team',
  avatar: '/images/authors/default.png',
  bio: '致力于系统化整理高质量知识，帮助大众建立完整的知识体系。',
  articleCount: 12,
};

export const articles: Article[] = [
  {
    id: '001',
    title: '极简收纳法：让小空间也能井井有条',
    summary: '通过分类、垂直收纳和断舍离三大原则，即使没有大房子，也能打造整洁舒适的生活空间。本文分享 10 个可立即上手的收纳技巧。',
    content: `## 为什么收纳如此重要

生活在一个整洁有序的环境中，不仅能提升效率，还能改善心情。研究表明，杂乱的环境会增加皮质醇水平，导致压力上升。

## 三大收纳原则

### 1. 分类原则

将所有物品按类别分组：
- **衣物**：按季节、颜色、使用频率分类
- **书籍**：按主题、阅读状态分类
- **杂物**：按功能区域分类

> 分类的核心是：每个物品都有固定的"家"。

### 2. 垂直收纳

利用墙面和立体空间：
- 使用层架、挂钩、收纳盒
- 衣柜内使用分层隔板
- 门后安装挂袋

### 3. 断舍离

定期清理不需要的物品：
- **一年未用** → 考虑丢弃或捐赠
- **重复功能** → 保留最好的一件
- **情感负担** → 拍照留念后处理

## 10 个即时可做的技巧

1. **起床后立即整理床铺** — 瞬间提升房间整洁度 50%
2. **桌面只留当前任务所需物品**
3. **使用透明收纳盒** — 一目了然，减少翻找
4. **文件按年份归档** — 每年年底整理一次
5. **厨房台面保持空旷** — 小家电收进柜子
6. **鞋柜竖放** — 容量翻倍
7. **数据线统一收纳** — 用魔术贴绑好，放进盒子
8. **冰箱定期清理** — 过期食品及时处理
9. **浴室用品上墙** — 吸盘挂钩是神器
10. **睡前 10 分钟归位** — 养成习惯，永不杂乱

## 进阶：建立你的收纳系统

| 区域 | 收纳工具 | 频率 |
|------|---------|------|
| 卧室 | 抽屉分隔板 | 每周 |
| 厨房 | 密封保鲜盒 | 每月 |
| 书房 | 文件柜 | 每季度 |
| 储藏室 | 标签收纳箱 | 每半年 |

## 总结

收纳不是一次性任务，而是持续的生活方式。从今天开始，选择一个小区域实践，慢慢扩展到整个生活空间。`,
    category: ArticleCategory.LIFE,
    subCategory: 'home-tips',
    tags: ['收纳', '极简生活', '居家技巧', '断舍离'],
    publishDate: '2024-12-15T08:00:00Z',
    readingTime: 5,
    author: defaultAuthor,
    coverImage: '/images/articles/organization.jpg',
    isFeatured: true,
    viewCount: 2847,
    likeCount: 156,
    bookmarkCount: 89,
    status: ArticleStatus.PUBLISHED,
    createdAt: '2024-12-10T10:00:00Z',
    updatedAt: '2024-12-15T08:00:00Z',
    toc: [],
  },
  {
    id: '002',
    title: '指数基金投资指南：从入门到实践',
    summary: '指数基金是普通人参与股市最省心的方式。本文系统讲解指数基金的选择方法、定投策略和常见误区，帮你建立稳健的投资框架。',
    content: `## 什么是指数基金

指数基金（Index Fund）是一种被动型基金，目标是跟踪特定市场指数的表现，而非试图超越市场。

## 为什么推荐指数基金

### 核心优势

- **低成本**：管理费率通常只有 0.1% - 0.5%
- **分散风险**：一只基金包含几十到几百只股票
- **透明度高**：持仓完全公开，跟踪误差可查
- **长期表现优异**：大部分主动型基金跑不赢指数

> "通过定期投资指数基金，一个什么都不懂的投资者通常都能打败大部分专业基金经理。" —— 沃伦·巴菲特

## 常见指数基金类型

| 类型 | 代表指数 | 特点 |
|------|---------|------|
| 宽基指数 | 沪深 300、标普 500 | 覆盖大盘，风险分散 |
| 行业指数 | 中证医药、纳斯达克 | 聚焦行业，波动较大 |
| 策略指数 | 红利指数、低波动 | 因子加权，长期超额 |
| 海外指数 | 恒生、日经 225 | 分散地域风险 |

## 定投策略详解

### 什么是定投

定期定额投资，即每月/每周固定投入固定金额购买基金。

### 定投的优势

1. **平滑成本**：高位少买、低位多买，自动实现"低买高卖"
2. **强制储蓄**：养成投资习惯，克服拖延
3. **心理负担小**：不用判断市场高低点

### 定投计算公式

假设每月定投 1000 元，年化收益 8%，20 年后：

- 本金：24 万
- 终值：约 59 万
- 复利效应：35 万

## 常见误区

1. **频繁查看账户** → 焦虑导致非理性操作
2. **市场高点开始定投** → 短期内可能亏损，但长期不影响
3. **一亏损就停止** → 错过低位积累筹码的机会
4. **只投一只基金** → 建议配置 2-3 只不同类型

## 实操步骤

1. 开设证券账户或基金账户
2. 选择 2-3 只跟踪宽基指数的基金
3. 设置自动定投（每月工资日后 3 天）
4. 每年检查一次，必要时再平衡
5. 保持耐心，坚持 5 年以上

## 总结

指数基金投资的核心是：**简单、低成本、长期坚持**。不要试图预测市场，通过纪律性的定投，让时间成为你的朋友。`,
    category: ArticleCategory.FINANCE,
    subCategory: 'investment',
    tags: ['投资', '基金', '理财', '定投', '被动投资'],
    publishDate: '2024-12-12T08:00:00Z',
    readingTime: 8,
    author: defaultAuthor,
    coverImage: '/images/articles/investment.jpg',
    isFeatured: true,
    viewCount: 4521,
    likeCount: 312,
    bookmarkCount: 198,
    status: ArticleStatus.PUBLISHED,
    createdAt: '2024-12-08T10:00:00Z',
    updatedAt: '2024-12-12T08:00:00Z',
    toc: [],
  },
  {
    id: '003',
    title: 'TypeScript 进阶：类型体操实战指南',
    summary: '从基础泛型到高级类型工具，系统掌握 TypeScript 的类型系统。通过 15 个实战案例，让你的代码类型安全且表达力十足。',
    content: `## 为什么需要类型体操

TypeScript 的类型系统是一门图灵完备的语言。掌握类型体操能让你：
- 写出更安全的代码
- 构建更灵活的库 API
- 在编译期捕获更多错误

## 基础工具类型

### Partial / Required / Pick / Omit

\`\`\`typescript
// 将所有属性设为可选
interface User {
  id: number;
  name: string;
  email: string;
}

type PartialUser = Partial<User>;
// { id?: number; name?: string; email?: string; }

// 只选取部分属性
type UserPreview = Pick<User, 'id' | 'name'>;
// { id: number; name: string; }
\`\`\`

### Record / ReturnType / Parameters

\`\`\`typescript
// 创建映射类型
type PageInfo = Record<string, { title: string; path: string }>;

// 提取函数返回值类型
function createUser() { return { id: 1, name: 'John' }; }
type NewUser = ReturnType<typeof createUser>;
\`\`\`

## 泛型实战

### 条件类型

\`\`\`typescript
type IsString<T> = T extends string ? true : false;

type A = IsString<'hello'>; // true
type B = IsString<123>;     // false
\`\`\`

### 映射类型进阶

\`\`\`typescript
// 将对象所有值转为字符串
type Stringify<T> = {
  [K in keyof T]: string;
};

type StringUser = Stringify<User>;
// { id: string; name: string; email: string; }
\`\`\`

## 高级模式

### 模板字面量类型

\`\`\`typescript
type EventName<T extends string> = \`on\${Capitalize<T>}\`;

type ClickEvent = EventName<'click'>; // 'onClick'
type HoverEvent = EventName<'hover'>;   // 'onHover'
\`\`\`

### 递归类型

\`\`\`typescript
type DeepReadonly<T> = {
  readonly [K in keyof T]: T[K] extends object
    ? DeepReadonly<T[K]>
    : T[K];
};
\`\`\`

## 实战：构建一个类型安全的 API 客户端

\`\`\`typescript
type APIEndpoints = {
  '/users': { get: { response: User[] } };
  '/users/:id': { get: { response: User } };
};

type ExtractParams<T> = T extends \`\${infer _}/:\${infer Param}\`
  ? Param
  : never;

// 使用...
const userId = '123' as ExtractParams<'/users/:id'>; // 'id'
\`\`\`

## 总结

类型体操不是炫技，而是让类型系统更好地服务于代码质量。从基础工具类型开始，逐步掌握泛型和条件类型，最终能在实际项目中游刃有余。`,
    category: ArticleCategory.TECH,
    subCategory: 'programming',
    tags: ['TypeScript', '编程', '前端', '类型系统'],
    publishDate: '2024-12-10T08:00:00Z',
    readingTime: 12,
    author: defaultAuthor,
    coverImage: '/images/articles/typescript.jpg',
    isFeatured: true,
    viewCount: 3567,
    likeCount: 278,
    bookmarkCount: 245,
    status: ArticleStatus.PUBLISHED,
    createdAt: '2024-12-05T10:00:00Z',
    updatedAt: '2024-12-10T08:00:00Z',
    toc: [],
  },
  {
    id: '004',
    title: '地中海饮食：科学验证的长寿秘诀',
    summary: '地中海饮食连续 6 年被评为全球最健康饮食模式。本文深入解析其饮食金字塔、核心食材和一周食谱，帮助你轻松践行这种健康的饮食方式。',
    content: `## 什么是地中海饮食

地中海饮食（Mediterranean Diet）源于地中海沿岸国家的传统饮食习惯，强调全谷物、蔬菜水果、橄榄油、鱼类和适量红酒。大量研究表明，这种饮食模式与心血管疾病风险降低、认知功能改善和寿命延长密切相关。

## 地中海饮食金字塔

| 层级 | 食物 | 频率 |
|------|------|------|
| 顶层 | 红肉、甜食 | 每月几次 |
| 上层 | 禽肉、蛋、奶制品 | 每周几次 |
| 中层 | 鱼类、海鲜 | 每周 ≥ 2 次 |
| 下层 | 水果、蔬菜、全谷物、豆类、坚果、橄榄油 | 每餐 |
| 基础 | 运动、社交、充足睡眠 | 每日 |

## 核心食材清单

### 每天必吃
- **特级初榨橄榄油**：主要脂肪来源，富含单不饱和脂肪酸
- **全谷物**：糙米、全麦面包、燕麦、藜麦
- **蔬菜**：番茄、菠菜、西兰花、彩椒
- **水果**：蓝莓、橙子、苹果、葡萄
- **坚果**：核桃、杏仁、开心果（每天一小把）

### 每周必吃
- **深海鱼类**：三文鱼、沙丁鱼、鲭鱼（富含 Omega-3）
- **豆类**：扁豆、鹰嘴豆、黑豆
- **酸奶/奶酪**：选择无糖或低糖版本

### 限制摄入
- **加工食品**：香肠、火腿、罐头
- **精制糖**：含糖饮料、甜点
- **反式脂肪**：人造黄油、油炸食品

## 一周食谱示例

### 周一
- **早餐**：希腊酸奶 + 蓝莓 + 核桃 + 蜂蜜
- **午餐**：藜麦沙拉 + 烤鸡胸肉 + 橄榄油醋汁
- **晚餐**：烤三文鱼 + 烤蔬菜 + 全麦面包

### 周二
- **早餐**：全麦吐司 + 牛油果 + 水煮蛋
- **午餐**：鹰嘴豆泥 + 蔬菜条 + 皮塔饼
- **晚餐**：番茄罗勒意面 +  side salad

### 周三
- **早餐**：燕麦粥 + 坚果 + 香蕉
- **午餐**：地中海风格 wrap + 鹰嘴豆 + 彩椒
- **晚餐**：烤沙丁鱼 + 蒸西兰花 + 糙米

> 记住：地中海饮食不仅仅是食物，更是一种生活方式——享受用餐、与人分享、细嚼慢咽。

## 科学研究支持

- **PREDIMED 研究**：7,000 名参与者，5 年跟踪，心血管疾病风险降低 30%
- **MIND 饮食研究**：严格遵循者阿尔茨海默病风险降低 53%
- **Blue Zones 研究**：全球长寿地区均与地中海饮食模式相似

## 入门建议

1. **从橄榄油开始**：替换掉家里的精炼植物油
2. **增加蔬菜比例**：每餐盘子一半是蔬菜
3. **每周两次鱼类**：尤其是富含脂肪的深海鱼
4. **选择全谷物**：把白米白面换成糙米全麦
5. **享受过程**：慢慢吃，和家人朋友一起

## 总结

地中海饮食不需要复杂的计算或严格的限制，它更像是一种自然而然的生活方式选择。从今天开始，在你的餐桌上添加一些地中海元素吧。`,
    category: ArticleCategory.HEALTH,
    subCategory: 'diet',
    tags: ['饮食', '地中海饮食', '健康', '营养', '长寿'],
    publishDate: '2024-12-08T08:00:00Z',
    readingTime: 10,
    author: defaultAuthor,
    coverImage: '/images/articles/mediterranean-diet.jpg',
    isFeatured: true,
    viewCount: 2134,
    likeCount: 189,
    bookmarkCount: 167,
    status: ArticleStatus.PUBLISHED,
    createdAt: '2024-12-03T10:00:00Z',
    updatedAt: '2024-12-08T08:00:00Z',
    toc: [],
  },
  {
    id: '005',
    title: '深度工作：在碎片化时代找回专注力',
    summary: '不断弹出的通知、无穷尽的邮件、多任务并行——现代工作方式正在摧毁我们的深度思考能力。本文介绍 Cal Newport 的深度工作理论，并提供可操作的实践方法。',
    content: `## 深度工作的定义

深度工作（Deep Work）是指在无干扰状态下进行的高认知价值活动。与之相对的是"浅层工作"——那些对认知要求不高、通常可以在分心状态下完成的任务。

## 为什么深度工作越来越重要

### 知识经济的新法则

1. **快速掌握复杂技能的能力** 变得稀缺且有价值
2. **高质量产出** 胜过大量低质量产出
3. **深度工作** 是快速学习和高质量产出的必要条件

> "深度工作能力日益稀缺，而与此同时，它在知识经济中的价值却日益提升。" —— Cal Newport

## 四大深度工作哲学

### 1. 禁欲主义哲学

完全切断浅层工作，只专注于深度工作。适合工作类型明确、产出可量化的人。

### 2. 双峰哲学

将时间分为深度工作区块和浅层工作区块。例如：每年 4 个月深度工作，8 个月教学/行政。

### 3. 节奏哲学

每天固定时间进行深度工作，形成习惯。例如：每天早上 5-7 点深度工作。

### 4. 记者哲学

在日程中随时插入深度工作片段。需要极强的自律和切换能力。

## 实践方法

### 建立仪式

| 仪式要素 | 示例 |
|---------|------|
| 地点 | 固定的书房/咖啡馆角落 |
| 时长 | 90 分钟为一个深度工作单元 |
| 规则 | 手机静音、断网、关闭邮件 |
| 支持 | 咖啡、白噪音、耳塞 |

### 拥抱无聊

不要一有空闲就刷手机。让大脑习惯无聊，这样才能在需要时进入深度状态。

### 戒除社交媒体

- 30 天数字排毒实验
- 评估每个工具对核心目标的贡献
- 采用"工具选择法"而非"任何益处法"

### 深度工作训练

\`\`\`
第 1-2 周：每天 1 小时深度工作
第 3-4 周：每天 2 小时深度工作
第 5-6 周：每天 3-4 小时深度工作
长期目标：每天 4 小时高质量深度工作
\`\`\`

## 常见挑战与解决方案

| 挑战 | 解决方案 |
|------|---------|
| 同事打扰 | 设置"深度工作"状态标识，解释你的方法 |
| 会议过多 | 批量处理会议，争取无会议日 |
| 邮件压力 | 固定时间查邮件，设置自动回复 |
| 精力不足 | 保证睡眠、运动、营养 |
| 缺乏动力 | 设定明确的产出目标，追踪进度 |

## 度量你的深度工作

创建"深度工作日志"：
- 每天记录深度工作小时数
- 每周回顾产出质量
- 每月评估技能进步

目标：每周 15-20 小时深度工作 = 世界级产出水平

## 总结

深度工作不是天赋，而是可以训练的能力。在注意力被无限争夺的时代，拥有深度工作的能力，就是拥有核心竞争力。从今天开始，选择一个工作哲学，建立你的深度工作仪式。`,
    category: ArticleCategory.LIFE,
    subCategory: 'efficiency',
    tags: ['深度工作', '效率', '专注力', '时间管理', ' productivity'],
    publishDate: '2024-12-05T08:00:00Z',
    readingTime: 9,
    author: defaultAuthor,
    coverImage: '/images/articles/deep-work.jpg',
    isFeatured: false,
    viewCount: 1876,
    likeCount: 134,
    bookmarkCount: 112,
    status: ArticleStatus.PUBLISHED,
    createdAt: '2024-12-01T10:00:00Z',
    updatedAt: '2024-12-05T08:00:00Z',
    toc: [],
  },
  {
    id: '006',
    title: '紧急资金储备：你的财务安全网',
    summary: '紧急资金是财务自由的第一步。本文详细解释为什么你需要 3-6 个月的生活费储备，以及如何一步步建立这个安全网。',
    content: `## 什么是紧急资金

紧急资金（Emergency Fund）是专门为应对意外情况而储备的流动资金。它不是投资，而是保险——让你的生活在突发事件面前不至于崩溃。

## 为什么每个人都必须有

### 没有紧急资金的风险

- **失业**：平均找工作需要 3-6 个月
- **医疗急救**：即使有医保，自付部分可能很高
- **设备故障**：电脑、手机、汽车突然损坏
- **家庭变故**：需要紧急支援家人

> 没有紧急资金，任何意外都可能导致债务危机。

## 需要储备多少

| 情况 | 建议储备 | 说明 |
|------|---------|------|
| 单身，有稳定工作 | 3 个月支出 | 基本保障 |
| 有家庭/房贷 | 6 个月支出 | 家庭责任 |
| 自由职业/不稳定收入 | 6-12 个月支出 | 高风险缓冲 |
| 临近退休 | 1-2 年支出 | 医疗风险高 |

### 计算你的月支出

固定支出：
- 房租/房贷
- 水电网费
- 保险
- 基本食物
- 交通

目标 = 月支出 × 3~6

## 放在哪里

**理想特征**：
- 流动性高（随时可取）
- 本金安全
- 有一定收益（跑赢通胀）

**推荐工具**：
1. **货币基金**（余额宝等）— 灵活，收益 2% 左右
2. **短债基金** — 稍高收益，T+1 赎回
3. **银行活期理财** — 部分银行有高收益活期产品

**不推荐**：
- 股票/基金 — 波动太大
- 定期存款 — 提前支取损失利息
- 房产 — 流动性极差

## 建立步骤

### 阶段一：起步基金（1 个月支出）

目标：快速达到，获得基本安全感
方法：
- 削减非必要开支 1-2 个月
- 出售闲置物品
- 兼职/加班增加收入

### 阶段二：完整储备（3-6 个月支出）

方法：
- 每月工资到账先存紧急资金（"先存后花"）
- 设置自动转账
- 奖金/意外收入优先补充储备

### 阶段三：超额储备（可选）

如果你特别容易焦虑，可以储备更多。但超过 12 个月的资金应考虑其他用途（投资、提前还贷等）。

## 什么时候使用

**可以使用**：
- 失业期间的生活费
- 无法报销的医疗费用
- 必须立即维修的设备/车辆

**不应该使用**：
- 旅游、购物
- 投资机会（"抄底"）
- 借给朋友

> 用了之后，尽快补充回来！

## 与投资的优先级

**正确顺序**：
1. 先建立 1 个月起步基金
2. 同时配置医保/重疾险
3. 建立完整紧急资金
4. 开始长期投资（指数基金等）

紧急资金是地基，投资是上层建筑。没有地基，一切都是空中楼阁。

## 总结

紧急资金不是"如果有了多余的钱再存"，而是**必须优先建立的财务基础**。它让你在面对生活的不确定性时，拥有选择的底气。从今天开始，设定自动转账，先存下第一个月的储备。`,
    category: ArticleCategory.FINANCE,
    subCategory: 'risk-management',
    tags: ['理财', '紧急资金', '储蓄', '财务安全', '风险管理'],
    publishDate: '2024-12-03T08:00:00Z',
    readingTime: 7,
    author: defaultAuthor,
    coverImage: '/images/articles/emergency-fund.jpg',
    isFeatured: false,
    viewCount: 3245,
    likeCount: 267,
    bookmarkCount: 203,
    status: ArticleStatus.PUBLISHED,
    createdAt: '2024-11-28T10:00:00Z',
    updatedAt: '2024-12-03T08:00:00Z',
    toc: [],
  },
  {
    id: '007',
    title: 'AI 辅助编程：ChatGPT 与 Copilot 高效工作流',
    summary: 'AI 编程助手正在改变开发者的工作方式。本文分享如何将 ChatGPT 和 GitHub Copilot 融入日常开发流程，提升代码质量和开发效率。',
    content: `## AI 辅助编程的崛起

2024 年，AI 编程助手已经从"新奇玩具"变成了"生产力工具"。调查显示，使用 AI 辅助的开发者平均效率提升 30-50%。

## 两大工具定位

### GitHub Copilot

- **定位**：IDE 内的实时补全工具
- **擅长**：代码补全、函数生成、注释转代码
- **场景**：日常编码、样板代码、API 调用

### ChatGPT / Claude

- **定位**：对话式编程助手
- **擅长**：架构设计、代码审查、Debug、学习新技术
- **场景**：复杂问题、跨文件重构、技术选型

## 高效工作流

### 工作流 1：Copilot 日常编码

1. 写清晰的自然语言注释
2. 等待 Copilot 建议（Tab 接受）
3. 如果不满意，写更多示例代码
4. 使用 Ctrl+Enter 查看多个建议

### 工作流 2：ChatGPT 架构设计

\`\`\`
提示模板：
"我正在开发一个 [项目类型]，使用 [技术栈]。
需要实现 [功能描述]。
请帮我设计：
1. 数据模型
2. API 接口
3. 组件结构
4. 可能的边界情况"
\`\`\`

### 工作流 3：组合使用

| 步骤 | 工具 | 任务 |
|------|------|------|
| 1 | ChatGPT | 设计算法/架构 |
| 2 | Copilot | 实现具体代码 |
| 3 | ChatGPT | 代码审查和优化 |
| 4 | Copilot | 补充测试用例 |

## 提示工程技巧

### 给 AI 提供上下文

- 提供相关代码片段（而非文件名）
- 说明技术栈和版本
- 描述当前遇到的问题和已尝试的方案

### 分步请求

不要一次性要求完成所有功能。先框架，再细节。

### 要求解释

\`\`\`
"请生成代码，并解释每一部分的作用。"
"请提供 3 种实现方案，比较优缺点。"
\`\`\`

## 常见陷阱

1. **过度信任**：AI 生成的代码可能有 Bug 或安全漏洞
2. **代码质量下降**：AI 倾向于生成冗长、不优雅的代码
3. **依赖成瘾**：不思考直接复制，导致能力下降
4. **保密问题**：不要在公共 AI 中输入公司敏感代码

## 最佳实践

- **始终审查**：AI 生成的代码必须经过人眼审查
- **理解再使用**：不理解就不要复制
- **单元测试**：AI 代码更需要测试覆盖
- **渐进采用**：从简单任务开始，逐步扩展
- **保持学习**：AI 是工具，不是替代品

## 未来展望

- AI 将接管更多重复性编码工作
- 开发者角色转向架构设计和代码审查
- 代码质量取决于使用 AI 的人的能力
- "提示工程师"可能成为新的专业角色

## 总结

AI 不会取代程序员，但使用 AI 的程序员会取代不使用 AI 的程序员。关键是学会与 AI 协作，让 AI 处理重复劳动，你专注于创造性工作。`,
    category: ArticleCategory.TECH,
    subCategory: 'ai-tools',
    tags: ['AI', '编程', 'ChatGPT', 'Copilot', '效率工具'],
    publishDate: '2024-12-01T08:00:00Z',
    readingTime: 8,
    author: defaultAuthor,
    coverImage: '/images/articles/ai-coding.jpg',
    isFeatured: false,
    viewCount: 5123,
    likeCount: 389,
    bookmarkCount: 312,
    status: ArticleStatus.PUBLISHED,
    createdAt: '2024-11-25T10:00:00Z',
    updatedAt: '2024-12-01T08:00:00Z',
    toc: [],
  },
  {
    id: '008',
    title: '睡眠科学：如何获得高质量的夜间休息',
    summary: '睡眠不足影响记忆力、情绪和免疫系统。本文基于睡眠科学研究，提供一套完整的睡眠优化方案，帮助你每晚获得 7-8 小时高质量睡眠。',
    content: `## 睡眠的重要性

睡眠不仅是休息，更是大脑和身体进行修复、记忆巩固、代谢调节的关键时间。长期睡眠不足与以下问题相关：

- 认知能力下降（相当于血液酒精浓度 0.05%）
- 免疫力降低，感染风险增加
- 情绪不稳定，焦虑抑郁风险上升
- 代谢紊乱，肥胖和糖尿病风险增加
- 心血管疾病风险增加

## 睡眠周期

人的睡眠由 90 分钟的周期组成，每个周期包含：

1. **N1 期**：浅睡，容易被唤醒
2. **N2 期**：体温下降，心率减慢
3. **N3 期**：深睡，身体修复关键期
4. **REM 期**：快速眼动，梦境发生，记忆巩固

> 理想：每晚 4-5 个周期（6-7.5 小时），加上入睡时间，目标 7-8 小时。

## 睡眠优化方案

### 环境优化

| 因素 | 理想状态 | 方法 |
|------|---------|------|
| 温度 | 18-20°C | 空调/风扇，透气床品 |
| 光线 | 完全黑暗 | 遮光窗帘，移除电子设备 |
| 声音 | 安静或白噪音 | 耳塞，白噪音机 |
| 床垫 | 中等硬度 | 根据个人偏好选择 |
| 枕头 | 保持颈椎自然曲线 | 记忆棉或乳胶枕 |

### 睡前例行程序（Sleep Hygiene）

**睡前 2 小时**：
- 停止进食大餐
- 减少饮水
- 调暗室内灯光

**睡前 1 小时**：
- 关闭所有屏幕（手机、电脑、电视）
- 或开启夜间模式（蓝光滤镜）
- 进行放松活动：阅读纸质书、冥想、拉伸

**睡前 30 分钟**：
- 洗漱护肤
- 准备次日衣物/物品
- 写感恩日记或明日待办

**固定上床时间**：
- 即使周末也保持相同作息（±1 小时内）
- 建立生物钟的规律性

### 饮食与运动

**助眠食物**：
- 富含色氨酸：牛奶、香蕉、坚果
- 富含镁：深绿叶蔬菜、南瓜籽
- 洋甘菊茶：温和的天然镇静剂

**避免**：
- 咖啡因：下午 2 点后不喝咖啡/茶
- 酒精：虽然帮助入睡，但破坏睡眠质量
- 大量晚餐：消化系统工作影响睡眠

**运动时机**：
- 规律运动有助睡眠
- 但避免睡前 3 小时内剧烈运动
- 晨间运动效果最佳

### 认知行为疗法（CBT-I）

针对失眠的金标准非药物治疗：

1. **刺激控制**：床只用于睡觉，20 分钟睡不着就离开床
2. **睡眠限制**：减少卧床时间，提高睡眠效率
3. **认知重构**：改变对失眠的焦虑思维
4. **放松训练**：渐进式肌肉放松、腹式呼吸

## 睡眠追踪

使用手环或智能手表追踪：
- 睡眠时长
- 深睡/REM 比例
- 睡眠效率（实际睡眠/卧床时间）
- 睡眠规律性

目标指标：
- 睡眠效率 > 85%
- 深睡占比 15-20%
- REM 占比 20-25%

## 常见问题

| 问题 | 可能原因 | 解决方案 |
|------|---------|---------|
| 入睡困难 | 焦虑、屏幕蓝光、咖啡因 | 冥想、蓝光滤镜、戒咖啡 |
| 夜间醒来 | 温度、噪音、饮酒 | 优化环境、戒酒 |
| 早醒 | 压力、抑郁、衰老 | CBT-I、咨询医生 |
| 多梦/噩梦 | 压力、饮食、药物 | 减压、避免睡前进食 |
| 白天嗜睡 | 睡眠呼吸暂停、睡眠不足 | 睡眠研究、增加睡眠 |

## 总结

高质量睡眠是健康的基础投资。通过优化环境、建立睡前例行程序、调整饮食运动，你可以显著改善睡眠质量。今晚就开始尝试吧。`,
    category: ArticleCategory.HEALTH,
    subCategory: 'mental-health',
    tags: ['睡眠', '健康', '作息', '心理健康', '养生'],
    publishDate: '2024-11-28T08:00:00Z',
    readingTime: 9,
    author: defaultAuthor,
    coverImage: '/images/articles/sleep.jpg',
    isFeatured: false,
    viewCount: 1567,
    likeCount: 145,
    bookmarkCount: 134,
    status: ArticleStatus.PUBLISHED,
    createdAt: '2024-11-20T10:00:00Z',
    updatedAt: '2024-11-28T08:00:00Z',
    toc: [],
  },
  {
    id: '009',
    title: '家庭资产配置：四账户法则实战',
    summary: '不知道如何分配家庭资产？四账户法则（标准普尔家庭资产配置）是一个简单有效的框架。本文教你如何根据个人情况调整比例，实现财务稳健增长。',
    content: `## 什么是四账户法则

四账户法则（又称标准普尔家庭资产配置）将家庭资产分为四个账户，分别对应不同的用途和风险等级：

## 四个账户详解

| 账户 | 比例 | 用途 | 风险等级 | 存放工具 |
|------|------|------|---------|---------|
| 要花的钱 | 10% | 3-6 个月生活费 | 极低 | 货币基金、活期存款 |
| 保命的钱 | 20% | 保险、应急 | 低 | 重疾险、医疗险、意外险 |
| 生钱的钱 | 30% | 投资增值 | 中高 | 股票、基金、房产 |
| 保本的钱 | 40% | 养老、教育 | 中低 | 债券、养老金、教育金 |

## 第一个账户：要花的钱（10%）

这就是你的紧急资金。放在流动性最高的地方，随时可取。

**注意**：
- 如果月支出 1 万，这个账户应有 3-6 万
- 10% 是总资产比例，对于刚起步的人可能不够
- 优先保证这个账户，再考虑其他投资

## 第二个账户：保命的钱（20%）

保险不是投资，而是风险转移工具。

### 家庭保险配置顺序

1. **医保**（基础，必须）
2. **重疾险**（收入补偿，建议 30-50 万保额）
3. **百万医疗**（大病医疗费用，一年几百元）
4. **意外险**（意外身故/伤残，一年几十元）
5. **定期寿险**（家庭经济支柱必备）

> 保险支出占家庭年收入 5-10% 为宜。

## 第三个账户：生钱的钱（30%）

这是让你的财富增长的引擎。

### 配置建议

| 投资类型 | 比例 | 说明 |
|---------|------|------|
| 指数基金定投 | 50% | 核心配置，长期持有 |
| 主动型基金 | 20% | 选择优秀基金经理 |
| 个股 | 20% | 只有深入研究才配置 |
| 另类投资 | 10% | 黄金、REITs 等 |

**重要原则**：
- 不熟悉的领域不碰
- 不借钱投资
- 不把所有鸡蛋放一个篮子
- 长期持有，不追涨杀跌

## 第四个账户：保本的钱（40%）

确保未来的确定性需求。

### 目标匹配

| 目标 | 时间 | 工具 | 预期收益 |
|------|------|------|---------|
| 子女教育 | 10-15 年 | 教育年金、债券基金 | 3-5% |
| 退休养老 | 20-30 年 | 商业养老金、国债 | 3-4% |
| 买房首付 | 3-5 年 | 大额存单、短债基金 | 2-3% |

## 根据个人情况调整

### 年轻人（25-35 岁）

- 生钱的钱：可提高到 40-50%
- 保本的钱：可降低到 30%
- 时间是你的优势，可以承受更高波动

### 中年人（35-50 岁）

- 标准配置：10/20/30/40
- 逐渐增加保本的钱比例
- 保险配置要完善

### 临近退休（50-60 岁）

- 生钱的钱：降低到 20%
- 保本的钱：提高到 50%
- 要花的钱：提高到 6-12 个月支出

### 已退休

- 保本的钱：60%+
- 生钱的钱：10-20%
- 关注现金流而非资本增值

## 年度再平衡

每年检查一次四个账户的比例：
- 如果股票大涨，生钱的钱超过 35% → 卖出部分，补充其他账户
- 如果市场大跌，生钱的钱低于 25% → 从保本账户转入，低位买入

再平衡的本质：**高卖低买，机械执行，克服情绪**。

## 总结

四账户法则不是死板的比例，而是思考的框架。关键是：
1. 确保底线（要花的钱 + 保命的钱）
2. 追求增长（生钱的钱）
3. 规划未来（保本的钱）

根据你的人生阶段和风险承受能力，灵活调整比例。`,
    category: ArticleCategory.FINANCE,
    subCategory: 'asset-allocation',
    tags: ['理财', '资产配置', '家庭理财', '投资框架', '四账户法则'],
    publishDate: '2024-11-25T08:00:00Z',
    readingTime: 10,
    author: defaultAuthor,
    coverImage: '/images/articles/asset-allocation.jpg',
    isFeatured: false,
    viewCount: 2890,
    likeCount: 234,
    bookmarkCount: 198,
    status: ArticleStatus.PUBLISHED,
    createdAt: '2024-11-18T10:00:00Z',
    updatedAt: '2024-11-25T08:00:00Z',
    toc: [],
  },
  {
    id: '010',
    title: '正念冥想入门：每天 10 分钟改变大脑',
    summary: '正念冥想已被科学证实可以改变大脑结构，降低压力、提升专注力。本文提供零门槛的入门指南，从第一次呼吸开始。',
    content: `## 什么是正念冥想

正念（Mindfulness）是指有意识地、不加评判地关注当下的体验。冥想（Meditation）是训练正念的方法。

简单来说：
- **正念** = 状态
- **冥想** = 练习

## 科学证据

### 大脑结构变化

- **前额叶皮层增厚**：决策和注意力提升
- **杏仁核缩小**：压力和焦虑反应降低
- **海马体增大**：记忆和学习能力增强

### 生理益处

| 指标 | 变化 | 时间 |
|------|------|------|
| 皮质醇水平 | 降低 | 8 周 |
| 血压 | 降低 | 4-8 周 |
| 免疫力 | 增强 | 8-12 周 |
| 睡眠质量 | 改善 | 2-4 周 |
| 专注时长 | 增加 | 4-8 周 |

## 入门方法：呼吸冥想

### 基本步骤（10 分钟）

1. **找位置**：安静的地方，坐直（椅子或地板都可以）
2. **设计时器**：10 分钟，手机静音
3. **闭眼**：或半睁，目光柔和向下
4. **关注呼吸**：感受空气进入和离开
   - 鼻子：气息的温度变化
   - 胸部：起伏的感觉
   - 腹部：膨胀和收缩
5. **走神时**：温柔地把注意力拉回呼吸，不要责备自己
6. **结束时**：慢慢睁眼，感受身体，感恩这个时刻

### 关键心态

- **不追求"清空思维"**：目标是觉察，不是停止思考
- **不评判**：走神是正常的，每一次拉回都是一次练习
- **不比较**：没有"好"或"坏"的冥想，只有练习

## 进阶技巧

### 身体扫描（Body Scan）

从头顶到脚底，逐部位觉察感受：
- 紧张 → 尝试放松
- 疼痛 → 观察但不抗拒
- 麻木 → 正常，继续扫描

### 行走冥想

在室内或户外慢走：
- 感受脚底接触地面的感觉
- 身体重心的转移
- 手臂的摆动
- 呼吸与步伐的节奏

### 慈心冥想（Loving-Kindness）

对自己和他人发送善意：
\`\`\`
愿我平安
愿我快乐
愿我健康
愿我自在

愿 [亲人] 平安
愿 [朋友] 快乐
愿 [陌生人] 健康
愿 [不喜欢的人] 自在
\`\`\`

## 建立习惯

###  habit stacking（习惯叠加）

将冥想与现有习惯绑定：
- 起床后 → 冥想 10 分钟
- 午饭后 → 冥想 5 分钟
- 睡前 → 身体扫描 10 分钟

### 从小开始

| 周数 | 时长 | 频率 |
|------|------|------|
| 1-2 | 5 分钟 | 每天 |
| 3-4 | 10 分钟 | 每天 |
| 5-8 | 15 分钟 | 每天 |
| 9+ | 20 分钟 | 每天 |

### 追踪工具

- 简单日记：记录每天是否完成
- App：Headspace, Insight Timer, Calm
- 习惯追踪表：连续打卡的成就感

## 常见障碍

| 障碍 | 应对 |
|------|------|
| 没时间 | 从 5 分钟开始，比 0 分钟好 |
| 坐不住 | 身体酸痛正常，可换椅子或躺着 |
| 总是走神 | 这就是练习，走神 = 练习机会 |
| 觉得无聊 | 无聊也是体验，观察这种感受 |
| 怀疑效果 | 坚持 8 周再评估，不要提前判断 |

## 融入日常生活

正念不只是坐着冥想，更是生活态度：
- **正念饮食**：慢慢吃，感受味道和质地
- **正念洗澡**：感受水温、水流、声音
- **正念通勤**：观察周围，不刷手机
- **正念对话**：真正倾听，不急着回应

## 总结

正念冥想是最简单、最经济、最科学验证的大脑训练方法。每天 10 分钟，8 周后你可能会惊讶于自己的变化。不要追求完美，开始练习就是胜利。`,
    category: ArticleCategory.HEALTH,
    subCategory: 'mental-health',
    tags: ['冥想', '正念', '心理健康', '压力管理', '专注力'],
    publishDate: '2024-11-22T08:00:00Z',
    readingTime: 8,
    author: defaultAuthor,
    coverImage: '/images/articles/meditation.jpg',
    isFeatured: false,
    viewCount: 1987,
    likeCount: 178,
    bookmarkCount: 156,
    status: ArticleStatus.PUBLISHED,
    createdAt: '2024-11-15T10:00:00Z',
    updatedAt: '2024-11-22T08:00:00Z',
    toc: [],
  },
  {
    id: '011',
    title: 'Next.js 14 实战：构建全栈应用的最佳实践',
    summary: 'Next.js 14 带来了 App Router、Server Components 和 Server Actions 等重磅特性。本文通过构建一个真实项目，讲解现代 Next.js 开发的最佳实践。',
    content: `## Next.js 14 新特性概览

Next.js 14 标志着 React 服务端渲染架构的成熟。核心变化包括：

- **App Router**：文件系统路由，支持布局嵌套
- **Server Components**：默认服务端渲染，零 JS 传输
- **Server Actions**：表单提交直接调用服务端函数
- **Turbopack**：Rust 编写的增量编译器，速度提升 10 倍
- **Partial Prerendering**：静态和动态内容的混合渲染

## 项目架构设计

\`\`\`
my-app/
├── app/                    # App Router
│   ├── page.tsx           # 首页
│   ├── layout.tsx         # 根布局
│   ├── globals.css        # 全局样式
│   ├── loading.tsx        # 加载状态
│   ├── error.tsx          # 错误边界
│   ├── not-found.tsx      # 404 页面
│   ├── api/               # API 路由（可选）
│   └── (routes)/          # 路由分组
│       ├── blog/
│       │   └── [slug]/
│       │       └── page.tsx
│       └── dashboard/
│           └── page.tsx
├── components/            # 共享组件
├── lib/                   # 工具函数
├── types/                 # TypeScript 类型
├── public/                # 静态资源
└── middleware.ts          # 中间件
\`\`\`

## Server Components 最佳实践

### 什么时候使用 Server Components

- 数据获取（直接连接数据库）
- 访问后端资源
- 保持敏感信息在服务端（API 密钥等）
- 减少客户端 JS 体积

### 数据获取模式

\`\`\`typescript
// app/blog/page.tsx
async function getPosts() {
  const res = await fetch('https://api.example.com/posts', {
    next: { revalidate: 3600 } // ISR: 每小时重新验证
  });
  if (!res.ok) throw new Error('Failed to fetch posts');
  return res.json();
}

export default async function BlogPage() {
  const posts = await getPosts();
  return (
    <main>
      <h1>Blog Posts</h1>
      <PostList posts={posts} />
    </main>
  );
}
\`\`\`

## Client Components 使用场景

### 交互和状态

\`\`\`typescript
'use client';

import { useState } from 'react';

export function LikeButton({ postId }: { postId: string }) {
  const [liked, setLiked] = useState(false);

  return (
    <button
      onClick={() => setLiked(!liked)}
      className={liked ? 'text-red-500' : 'text-gray-500'}
    >
      {liked ? '❤️' : '🤍'}
    </button>
  );
}
\`\`\`

### 什么时候用 'use client'

- 使用 React hooks（useState, useEffect 等）
- 浏览器 API（window, document, localStorage）
- 事件监听（onClick, onSubmit 等）
- 第三方客户端库

## Server Actions 实战

### 表单提交

\`\`\`typescript
// app/actions.ts
'use server';

import { revalidatePath } from 'next/cache';

export async function createPost(formData: FormData) {
  const title = formData.get('title') as string;
  const content = formData.get('content') as string;

  await db.post.create({
    data: { title, content, published: true }
  });

  revalidatePath('/blog');
}

// app/blog/new/page.tsx
import { createPost } from '@/app/actions';

export default function NewPostPage() {
  return (
    <form action={createPost}>
      <input name="title" placeholder="Title" required />
      <textarea name="content" placeholder="Content" required />
      <button type="submit">Create Post</button>
    </form>
  );
}
\`\`\`

## 缓存策略

| 策略 | 使用场景 | API |
|------|---------|-----|
| 静态生成 | 不常变化的内容 | fetch(..., { cache: 'force-cache' }) |
| ISR | 定期更新的内容 | fetch(..., { next: { revalidate: 60 } }) |
| 动态渲染 | 个性化内容 | fetch(..., { cache: 'no-store' }) |
| 按需重验证 | 手动更新 | revalidatePath() / revalidateTag() |

## 性能优化

### 图片优化

\`\`\`typescript
import Image from 'next/image';

<Image
  src="/photo.jpg"
  alt="Description"
  width={800}
  height={600}
  priority        // 首屏图片优先加载
  placeholder="blur" // 模糊占位
/>
\`\`\`

### 字体优化

\`\`\`typescript
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN" className={inter.className}>
      <body>{children}</body>
    </html>
  );
}
\`\`\`

### 代码分割

- 路由级自动代码分割
- 动态导入：\`const Heavy = dynamic(() => import('./Heavy'))\`
- 第三方库按需加载

## 部署与监控

### Vercel 部署

1. 连接 GitHub 仓库
2. 自动构建和部署
3. 分支预览环境
4. 分析（Analytics）和速度洞察（Speed Insights）

### 自托管选项

- Docker 容器化
- Node.js 服务器（\`next start\`）
- 静态导出（\`next export\`）

## 总结

Next.js 14 让全栈 React 开发变得前所未有的简单。核心原则：
1. 默认用 Server Components，需要交互再用 Client Components
2. 数据获取在 Server Components 中直接完成
3. 利用缓存策略优化性能
4. Server Actions 简化表单和变异操作
5. 渐进式采用新特性，保持学习`,
    category: ArticleCategory.TECH,
    subCategory: 'programming',
    tags: ['Next.js', 'React', '前端', '全栈开发', 'Web开发'],
    publishDate: '2024-11-20T08:00:00Z',
    readingTime: 14,
    author: defaultAuthor,
    coverImage: '/images/articles/nextjs.jpg',
    isFeatured: false,
    viewCount: 4234,
    likeCount: 345,
    bookmarkCount: 298,
    status: ArticleStatus.PUBLISHED,
    createdAt: '2024-11-12T10:00:00Z',
    updatedAt: '2024-11-20T08:00:00Z',
    toc: [],
  },
  {
    id: '012',
    title: '高效运动指南：每周 3 小时的科学健身方案',
    summary: '没时间运动？科学研究表明，每周只需 3 小时高效训练就能获得显著健康收益。本文提供一套适合上班族的科学健身方案。',
    content: `## 为什么每周 3 小时足够

WHO 指南建议：
- 每周 150-300 分钟中等强度有氧运动，或
- 75-150 分钟高强度运动

换算下来：
- 中等强度：每天 30 分钟，每周 5 天
- 高强度：每周 3 次，每次 25 分钟

**关键是强度，不是时长。**

## 高效训练方案

### 方案 A：HIIT 高强度间歇（推荐）

每周 3 次，每次 30 分钟：

\`\`\`
热身：5 分钟动态拉伸

循环 × 4 轮：
- 30 秒 波比跳（全力）
- 30 秒 休息
- 30 秒 深蹲跳（全力）
- 30 秒 休息
- 30 秒 登山跑（全力）
- 30 秒 休息
- 30 秒 高抬腿（全力）
- 30 秒 休息

放松：5 分钟拉伸
总时间：约 30 分钟
\`\`\`

### 方案 B：力量 + 有氧组合

| 日期 | 内容 | 时长 |
|------|------|------|
| 周一 | 全身力量训练 | 45 分钟 |
| 周三 | 间歇跑（快跑 1 分钟 + 慢跑 2 分钟）× 8 | 30 分钟 |
| 周五 | 全身力量训练 | 45 分钟 |
| 周日 | 游泳/骑行/快走 | 60 分钟 |

### 方案 C：极简力量训练

每周 2 次，每次 40 分钟，只练 5 个动作：

1. **深蹲**（下肢 + 核心）
2. **俯卧撑**（胸 + 肩 + 三头）
3. **划船**（背 + 二头）
4. **肩推**（肩 + 核心）
5. **硬拉**（后链 + 握力）

每个动作 3 组 × 8-12 次，组间休息 90 秒。

## 运动强度判断

### 心率法

最大心率 = 220 - 年龄

| 强度 | 心率区间 | 感受 |
|------|---------|------|
| 低强度 | 50-60% | 轻松交谈 |
| 中强度 | 60-70% | 微喘，能说话 |
| 高强度 | 70-85% | 喘，难以说话 |
| 极限 | 85-95% | 非常喘，只能坚持几分钟 |

### 主观感受（RPE 量表）

1-10 分，6 分 = 稍累，8 分 = 累，9-10 分 = 极限

## 新手起步计划

### 第 1-2 周：建立习惯

- 每天快走 20 分钟
- 每周 2 次轻量力量训练（徒手）
- 目标：建立运动习惯，不追求强度

### 第 3-4 周：增加强度

- 快走改为慢跑，或加入间歇
- 力量训练增加组数或难度
- 目标：找到可持续的强度

### 第 5-8 周：正式方案

- 选择上述方案 A/B/C 之一
- 记录训练数据（重量、次数、时间）
- 目标：看到身体变化

### 第 9 周+：持续优化

- 渐进超负荷：每周增加重量或次数
- 尝试新运动：游泳、攀岩、球类
- 目标：终身运动习惯

## 运动营养要点

### 运动前（1-2 小时）
- 碳水化合物：香蕉、燕麦、全麦面包
- 避免：高脂肪食物（消化慢）

### 运动后（30 分钟内）
- 蛋白质 + 碳水：蛋白粉 + 香蕉，或鸡胸肉 + 米饭
- 帮助肌肉恢复和糖原补充

### 日常营养
- 蛋白质：每公斤体重 1.2-1.6 克
- 水分：每天 2-3 升
- 睡眠：7-8 小时（恢复关键）

## 常见误区

| 误区 | 真相 |
|------|------|
| 必须每天运动 | 休息也是训练的一部分 |
| 出汗多才有效 | 出汗是体温调节，不代表强度 |
| 局部减脂 | 减脂是全身性的，不存在局部减脂 |
| 空腹运动更燃脂 | 长期来看，总热量消耗才是关键 |
| 力量训练会成肌肉女 | 女性睾酮水平低，很难长肌肉 |

## 保持动力的秘诀

1. **设定具体目标**：不是"我要健康"，而是"3 个月跑完 5 公里"
2. **找到运动伙伴**：互相监督，增加乐趣
3. **记录进步**：拍照、测数据、写训练日志
4. **奖励自己**：达成目标后买新装备或体验
5. **允许休息**：一周不运动不会毁掉所有努力

## 总结

运动不是苦行，而是对自己的投资。每周 3 小时，分配到 3-4 次训练中，选择你喜欢的运动方式，循序渐进。最重要的不是完美的计划，而是开始行动。`,
    category: ArticleCategory.HEALTH,
    subCategory: 'exercise',
    tags: ['运动', '健身', 'HIIT', '健康', '训练计划'],
    publishDate: '2024-11-18T08:00:00Z',
    readingTime: 11,
    author: defaultAuthor,
    coverImage: '/images/articles/fitness.jpg',
    isFeatured: false,
    viewCount: 2678,
    likeCount: 198,
    bookmarkCount: 176,
    status: ArticleStatus.PUBLISHED,
    createdAt: '2024-11-10T10:00:00Z',
    updatedAt: '2024-11-18T08:00:00Z',
    toc: [],
  },
];

// 为每篇文章生成 TOC 和阅读时间
articles.forEach((article) => {
  article.toc = extractToc(article.content);
  article.readingTime = readingTime(article.content);
});

export function getArticleById(id: string): Article | undefined {
  return articles.find((a) => a.id === id);
}

export function getArticlesByCategory(category: ArticleCategory): Article[] {
  return articles.filter((a) => a.category === category && a.status === ArticleStatus.PUBLISHED);
}

export function getFeaturedArticles(limit: number = 6): Article[] {
  return articles
    .filter((a) => a.isFeatured && a.status === ArticleStatus.PUBLISHED)
    .slice(0, limit);
}

export function getLatestArticles(limit: number = 9): Article[] {
  return articles
    .filter((a) => a.status === ArticleStatus.PUBLISHED)
    .sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime())
    .slice(0, limit);
}

export function getPopularArticles(limit: number = 6): Article[] {
  return articles
    .filter((a) => a.status === ArticleStatus.PUBLISHED)
    .sort((a, b) => b.viewCount - a.viewCount)
    .slice(0, limit);
}

export function getRelatedArticles(article: Article, limit: number = 3): Article[] {
  return articles
    .filter(
      (a) =>
        a.id !== article.id &&
        a.status === ArticleStatus.PUBLISHED &&
        (a.category === article.category || a.tags.some((t) => article.tags.includes(t)))
    )
    .sort((a, b) => {
      const aMatch = a.tags.filter((t) => article.tags.includes(t)).length;
      const bMatch = b.tags.filter((t) => article.tags.includes(t)).length;
      return bMatch - aMatch || b.viewCount - a.viewCount;
    })
    .slice(0, limit);
}

export function getAllTags(): { name: string; slug: string; count: number }[] {
  const tagMap = new Map<string, number>();
  articles.forEach((article) => {
    article.tags.forEach((tag) => {
      tagMap.set(tag, (tagMap.get(tag) || 0) + 1);
    });
  });
  return Array.from(tagMap.entries())
    .map(([name, count]) => ({ name, slug: name, count }))
    .sort((a, b) => b.count - a.count);
}

export function searchArticles(keyword: string): Article[] {
  const lower = keyword.toLowerCase();
  return articles.filter(
    (a) =>
      a.status === ArticleStatus.PUBLISHED &&
      (a.title.toLowerCase().includes(lower) ||
        a.summary.toLowerCase().includes(lower) ||
        a.tags.some((t) => t.toLowerCase().includes(lower)) ||
        a.content.toLowerCase().includes(lower))
  );
}
