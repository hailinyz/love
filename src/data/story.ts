/**
 * 所有可定制内容集中在这里。
 * 修改这个文件就能自定义整个网站的内容，不需要动组件代码。
 */

// ===== 基本信息 =====
export const coupleInfo = {
  hisName: "梁元章",
  herName: "陈良宇",
  togetherSince: "2026年3月14日", // 格式：YYYY年M月D日
};

// ===== 第一页：甜蜜事实 =====
export const facts = [
  "我们已经一起度过了 {days} 天",
  "每次看到你笑，我的世界都亮了",
  "你是我这辈子做过最好的事",
];

// ===== 第二页：时间线里程碑 =====
export interface Milestone {
  date: string;
  title: string;
  description: string;
}

export const milestones: Milestone[] = [
  {
    date: "2026年3月14日",
    title: "第一次见面",
    description: "那天阳光很好，我第一次见到你，心跳就漏了一拍。",
  },
  {
    date: "2026年3月28日",
    title: "第一次约会",
    description: "我们一起吃了饭、散了步，那天的月亮特别圆。",
  },
  {
    date: "2026年5月20日",
    title: "第一个情人节",
    description: "送你礼物的时候，你眼睛亮亮的样子，我记得到现在。",
  },
  {
    date: coupleInfo.togetherSince,
    title: "在一起啦！",
    description: "从那天起，每一天都因为有你而变得不一样。",
  },
  {
    date: "未来",
    title: "还有很多很多个明天",
    description: "想和你一起去更多地方，做更多事，看更美的风景。",
  },
];

// ===== 第三页：情书 =====
export const loveLetter = {
  greeting: `${coupleInfo.herName}：`,
  body: `见字如面。

其实有很多话一直藏在心里，不知道该从哪里说起。

还记得第一次见你的时候吗？从那以后，我的世界里就多了一种颜色，叫作「有你的颜色」。

我喜欢你认真做事的样子，喜欢你笑起来的样子，甚至喜欢你生气的样子——因为那都是你的样子。

和你在一起的每一天，我都觉得生活特别美好。哪怕只是简单地待在一起，不说话也很舒服。

谢谢你出现在我的生命里，让我知道原来被一个人惦记着，是这么幸福的事。`,
  closing: `永远爱你的，
${coupleInfo.hisName}`,
};

// ===== 第四页：表白终章 =====
export const confession = {
  mainText: `${coupleInfo.herName}，`,
  subText: "我喜欢你。",
  details: [
    "不是一时兴起，",
    "是每一天都比前一天更喜欢。",
  ],
  finalQuestion: "老婆我爱你！",
  finalAnswer: "我梁元章最喜欢陈良宇！❤️",
};

// ===== 彩蛋 =====
export const easterEggConfig = {
  hiddenMessage: "🎉 恭喜你发现了隐藏惊喜！这是我们之间的小秘密~",
  triggerCount: 5, // 连续点击次数
};
