/* =========================================================
   主页内容都在这个文件里。改内容只需改这里，不用动别的文件。
   每一项的 en 是英文，zh 是中文。留空 "" 的链接不会显示。
   ========================================================= */
window.SITE = {
  name: { en: "Yuxiang Ma", zh: "马钰翔" },
  altName: { en: "(马钰翔)", zh: "(Yuxiang Ma)" },
  role: {
    en: "M.S. Student · Software Engineering",
    zh: "硕士研究生 · 软件工程"
  },
  school: { en: "Southeast University", zh: "东南大学" },
  schoolUrl: "https://www.seu.edu.cn/",
  location: { en: "Nanjing, China", zh: "中国 · 南京" },
  email: "yuxiangma@seu.edu.cn",
  links: {
    scholar: "https://scholar.google.com/citations?view_op=list_works&hl=zh-CN&user=aI5U6msAAAAJ",
    github: "https://github.com/myxseu"
  },
  advisorUrl: "",                         // 可选：导师主页链接
  photo: "assets/img/photo.jpg",

  bio: {
    en: "I study multimodal retrieval, and most of my work is on composed image retrieval: finding a target image from a reference image plus a short text that describes the change. Recently I have been exploring how multimodal large language models (MLLMs) can handle this task without retraining, as in SkillCIR. I am pursuing an M.S. in Software Engineering at Southeast University (since 2025) as a member of the PALM Lab, advised by {advisor}. I earned my B.Eng. in Artificial Intelligence at China University of Mining and Technology, ranked 2nd of 106 in my major. If our interests overlap, feel free to email me.",
    zh: "我做多模态检索，主要研究组合图像检索：给定一张参考图和一句描述修改的文字，找出想要的目标图片。最近在探索怎样让多模态大模型（MLLM）不重新训练也能做好这件事，比如 SkillCIR。我目前在东南大学攻读软件工程硕士（2025 年入学），是模式学习与挖掘实验室（PALM）的成员，导师为{advisor}。本科就读于中国矿业大学人工智能专业，专业排名 2/106。如果你也关注相关方向，欢迎发邮件交流。"
  },
  advisor: { en: "Prof. Yuheng Jia", zh: "贾育衡教授" },
  interests: [
    { en: "Multimodal Retrieval", zh: "多模态检索" },
    { en: "Composed Image Retrieval", zh: "组合图像检索" },
    { en: "Multimodal Large Language Models", zh: "多模态大模型" }
  ],

  /* 新闻：date 写 "2026.10" 这样的格式；不知道月份的先写年份 */
  news: [
    /* {title} 会被替换成论文全名（斜体，点击跳到下面的论文条目）；pub 填论文的 id */
    { date: "2026.12", pub: "skillcir",
      links: [{ label: "Code", url: "https://github.com/myxseu/SkillCIR" }],
      en: "{title} was accepted to AAAI 2027. It lets a frozen multimodal large language model learn skill banks from retrieval feedback, so it can do composed image retrieval without any training. The code is open-sourced on GitHub.",
      zh: "论文 {title} 被 AAAI 2027 录用。这项工作让冻结的多模态大模型从检索反馈中学习技能库，不需要训练就能做组合图像检索。代码已在 GitHub 开源。" },
    { date: "2026.10", pub: "euacal",
      links: [{ label: "arXiv", url: "https://arxiv.org/abs/2610.12048" }],
      en: "{title} (EUA-Cal) is now public on arXiv. It uses the model from early in training as an uncertainty anchor, so the final model is less overconfident.",
      zh: "论文 {title}（EUA-Cal）已在 arXiv 公开。它把训练早期的模型当作不确定性的参照，让训练后的模型不那么过度自信。" },
    { date: "2026.08", pub: "routing",
      links: [{ label: "arXiv", url: "https://arxiv.org/abs/2608.20805" }],
      en: "{title} was accepted to Findings of EMNLP 2026. The work is on finding the right evidence in long videos for each question.",
      zh: "论文 {title} 被 Findings of EMNLP 2026 录用。这项工作研究在长视频里按问题找到需要的证据。" },
    { date: "2026.07", pub: "plume",
      links: [{ label: "arXiv", url: "https://arxiv.org/abs/2604.02073" }],
      en: "{title} was accepted to ACM MM 2026. The work is on universal multimodal embedding.",
      zh: "论文 {title} 被 ACM MM 2026 录用。这项工作研究通用的多模态检索表征。" }
  ],

  /* 论文：status 为 "accepted" 或 "review"；me 用来加粗本人名字；* 表示共同第一作者
     year 用来按年份分组；highlight: true 会给这一条加淡色底（一作/共一的论文）
     thumb 是论文首页缩略图，放在 assets/img/ 里；没有就留空，会显示占位图 */
  me: "Y. Ma",
  pubs: [
    { id: "skillcir", status: "accepted", venue: "AAAI 2027", tier: "CCF-A", year: 2027, highlight: true,
      thumb: "assets/img/page1-skillcir.jpg", pdf: "assets/papers/SkillCIR-AAAI2027.pdf",
      title: "SkillCIR: A Unified Framework for Skillbank Learning and Skillbank-Guided Inference in Composed Image Retrieval",
      authors: "Y. Ma*, T. Wang*, Y. Chen, Z. Hua, Y. Xie, X. Tang, H. Guo, Y. Jia",
      topic: { en: "Composed Image Retrieval", zh: "组合图像检索" },
      desc: {
        en: "Existing training-free methods prompt a frozen MLLM with hand-written rules that are fixed before any retrieval feedback. SkillCIR lets one frozen Qwen3-VL-8B learn skill banks for two roles (description composer and candidate verifier) from retrieval trajectories, keeps only the skills that measurably improve retrieval, and fuses the two rankings, with no weight updates. It is best on all three benchmarks: CIRCO mAP@5 39.85%, CIRR R_s@1 82.53%, FashionIQ average R@50 62.03%.",
        zh: "现有免训练方法让冻结的多模态大模型按人工写死的提示工作，规则在看到检索效果前就已定好。SkillCIR 让同一个冻结的 Qwen3-VL-8B 从检索轨迹中为“生成描述”和“验证候选”两个角色学习技能库，只保留实测能提分的技能，再融合两路排序，全程不更新权重。三个基准均为最优：CIRCO mAP@5 39.85%、CIRR R_s@1 82.53%、FashionIQ 平均 R@50 62.03%。"
      },
      links: [{ label: "Code", url: "https://github.com/myxseu/SkillCIR" }] },

    { id: "plume", status: "accepted", venue: "ACM MM 2026", tier: "CCF-A", year: 2026,
      thumb: "assets/img/page1-plume.jpg", pdf: "https://arxiv.org/pdf/2604.02073",
      title: "Plume: Latent Reasoning Based Universal Multimodal Embedding",
      authors: "C. He, X. Hao, T. Yang, Y. Ma, Y. Jia, L. Wu, C. Zhao, H. Guo, J. Wang",
      topic: { en: "Multimodal Embedding", zh: "多模态检索表征" },
      links: [{ label: "arXiv", url: "https://arxiv.org/abs/2604.02073" }] },

    { id: "routing", status: "accepted", venue: "EMNLP 2026 Findings", tier: "CCF-B", year: 2026,
      thumb: "assets/img/page1-routing.jpg", pdf: "https://arxiv.org/pdf/2608.20805",
      title: "Routing Before Looking: Query-Adaptive Evidence Acquisition for Long-form Video Understanding",
      authors: "T. Wang, X. Wu, Y. Ma, R. Liang, J. Kang, Y. Hao, Z. Wei, L. Qu, H. Guo, J. Wang",
      topic: { en: "Long-Video Evidence Retrieval", zh: "长视频证据检索" },
      links: [{ label: "arXiv", url: "https://arxiv.org/abs/2608.20805" }] },

    { id: "euacal", status: "review", venue: "ICLR 2027", tier: { en: "Under Review", zh: "在投" }, year: 2027,
      thumb: "assets/img/page1-euacal.jpg", pdf: "https://arxiv.org/pdf/2610.12048",
      title: "Do Not Train Away Uncertainty: Early Uncertainty Anchored Calibration",
      authors: "Y. Xie, J. Tang, Z. Hua, Y. Ma, S. Qin, Y. Hou, H. Liu, J. Hou, Y. Jia",
      topic: { en: "Model Calibration", zh: "模型置信度校准" },
      desc: {
        en: "Models are better calibrated early in training and grow overconfident later. EUA-Cal uses the early model as an uncertainty anchor, with early-prediction and prototype-structure regularization, and outperforms existing calibration methods on image classification and multiple-choice QA across 8 models.",
        zh: "模型在训练早期校准更好，继续训练会越来越过度自信。EUA-Cal 把早期模型作为不确定性锚点，加入早期预测正则和原型结构正则，在图像分类和多选问答、8 个模型上优于现有校准方法。"
      },
      links: [{ label: "arXiv", url: "https://arxiv.org/abs/2610.12048" }] }
  ],

  education: [
    { time: { en: "2025.09 – 2028.06 (expected)", zh: "2025.09 – 2028.06（预计）" },
      school: { en: "Southeast University", zh: "东南大学" },
      degree: { en: "M.S. in Software Engineering", zh: "软件工程 · 硕士（保研）" },
      note: { en: "PALM Lab, advised by Prof. Yuheng Jia", zh: "模式学习与挖掘实验室（PALM），导师：贾育衡" } },
    { time: { en: "2021.09 – 2025.06", zh: "2021.09 – 2025.06" },
      school: { en: "China University of Mining and Technology", zh: "中国矿业大学" },
      degree: { en: "B.Eng. in Artificial Intelligence", zh: "人工智能 · 学士" },
      note: { en: "Ranked 2/106 (top 1.9%)", zh: "专业排名 2/106（前 1.9%）" } }
  ],

  /* 荣誉：when 留空则不显示时间 */
  honors: [
    { when: "", title: { en: "National Scholarship", zh: "国家奖学金" },
      org: { en: "China University of Mining and Technology", zh: "中国矿业大学" } },
    { when: "", title: { en: "Xiaomi Special Scholarship", zh: "小米特等奖学金" },
      org: { en: "China University of Mining and Technology", zh: "中国矿业大学" } },
    { when: "", title: { en: "Jiangsu Province Merit Student", zh: "江苏省三好学生" },
      org: { en: "Jiangsu Province", zh: "江苏省" } }
  ],

  updated: "2026.12"
};
