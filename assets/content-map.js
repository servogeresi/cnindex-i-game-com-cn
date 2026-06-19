const contentSections = [
  {
    id: "guides",
    title: "新手入门",
    tags: ["爱游戏", "教程", "基础"],
    items: [
      { name: "快速开始", url: "https://cnindex-i-game.com.cn/start" },
      { name: "常见问题", url: "https://cnindex-i-game.com.cn/faq" }
    ]
  },
  {
    id: "reviews",
    title: "游戏评测",
    tags: ["爱游戏", "测评", "推荐"],
    items: [
      { name: "热门新游", url: "https://cnindex-i-game.com.cn/new" },
      { name: "经典回顾", url: "https://cnindex-i-game.com.cn/classic" }
    ]
  },
  {
    id: "community",
    title: "社区动态",
    tags: ["爱游戏", "社区", "活动"],
    items: [
      { name: "论坛热帖", url: "https://cnindex-i-game.com.cn/forum" },
      { name: "玩家创作", url: "https://cnindex-i-game.com.cn/creations" }
    ]
  }
];

const keywordTags = [
  "爱游戏", "攻略", "视频", "赛事", "公会", "福利", "更新", "排行"
];

function searchContent(query, sections = contentSections) {
  const results = [];
  const q = query.toLowerCase().trim();
  if (!q) return results;

  for (const section of sections) {
    const matchedItems = section.items.filter(item => {
      const nameMatch = item.name.toLowerCase().includes(q);
      const urlMatch = item.url.toLowerCase().includes(q);
      const tagMatch = section.tags.some(tag => tag.toLowerCase().includes(q));
      return nameMatch || urlMatch || tagMatch;
    });

    if (matchedItems.length > 0) {
      results.push({
        sectionId: section.id,
        sectionTitle: section.title,
        items: matchedItems
      });
    }
  }

  return results;
}

function filterByTag(tag, sections = contentSections) {
  const t = tag.toLowerCase().trim();
  return sections
    .filter(section => section.tags.some(tag => tag.toLowerCase() === t))
    .flatMap(section =>
      section.items.map(item => ({
        ...item,
        sectionTitle: section.title
      }))
    );
}

function generateSiteMap(sections = contentSections) {
  const map = {};
  for (const section of sections) {
    map[section.id] = {
      title: section.title,
      tags: section.tags.slice(),
      links: section.items.map(item => item.url)
    };
  }
  return map;
}

window.__contentMap = {
  sections: contentSections,
  keywords: keywordTags,
  search: searchContent,
  filterByTag: filterByTag,
  getSiteMap: generateSiteMap
};