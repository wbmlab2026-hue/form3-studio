// FORM³ 原创世界观 JSON 设定 + 极值压测预设（零抄袭、100% 原创）
window.FORM3_PRESETS = {
  normal: {
    id: "fogport-09",
    title: "雾港九号：潮汐守夜人",
    subtitle: "第三夜 · 退潮前的钟楼回声",
    genre: "近海悬疑 / 交互叙事",
    chapter: "卷三 · 丑时二刻",
    location: {
      name: "旧灯塔观测台",
      sector: "B-09 东堤尽头",
      depthOrAlt: "海面 +18.4m · 能见度 12m",
      weather: "咸雾 / 强退潮"
    },
    stats: [
      { key: "hp", label: "体力", value: 78, max: 100, unit: "", status: "normal" },
      { key: "san", label: "清醒度", value: 64, max: 100, unit: "", status: "warn" },
      { key: "tide", label: "距满潮", value: 42, max: 100, unit: "分", status: "danger" },
      { key: "clues", label: "已证线索", value: 4, max: 7, unit: "件", status: "normal" }
    ],
    inventory: ["黄铜怀表(停摆)", "潮汐手抄本", "煤油打火机", "9号铜钥匙"],
    npcs: [
      { id: "shen", name: "沈砚", role: "守塔老人", trust: 72, mood: "戒备中带一丝松动" },
      { id: "lin", name: "林雾", role: "航道测绘员", trust: 48, mood: "急于核对日志" }
    ],
    dialogue: [
      {
        id: "d1",
        speaker: "旁白",
        role: "narration",
        time: "02:14",
        text: "铁门合上的瞬间，海风把煤油灯焰压低了半寸。桌案上摊着一九八七年的潮汐记录，最新一页墨迹竟还未干。"
      },
      {
        id: "d2",
        speaker: "沈砚",
        role: "npc",
        time: "02:15",
        text: "「你手里那块黄铜表，不是港务局配发的。四十分钟后暗礁露头，你若真想看底下的铁箱，现在就把记录本翻到第七页。」"
      },
      {
        id: "d3",
        speaker: "林雾",
        role: "npc",
        time: "02:16",
        text: "「别急着信他。刚测出来的声呐回波在正东三十米，离灯塔基座太近了——那不是沉船，是人为砌出来的暗闸。」"
      },
      {
        id: "d4",
        speaker: "你",
        role: "player",
        time: "02:17",
        text: "把黄铜怀表推到灯焰旁，表盖内侧露出一串被海水蚀去一半的刻痕。"
      }
    ],
    choices: [
      { id: "c1", label: "当面翻开潮汐手抄本第七页", tag: "推进线索", risk: "低" },
      { id: "c2", label: "借测绘仪核对正东三十米暗闸坐标", tag: "声呐核验", risk: "中" },
      { id: "c3", label: "收起怀表，独自下探东堤排水口", tag: "高危潜行", risk: "高" }
    ]
  },
  stress: {
    id: "fogport-09-stress",
    title: "雾港九号：潮汐守夜人与超长副标题防破版极限压力测试场景（含中英混排 2026-V9）",
    subtitle: "极限状态栏测试 · 超大数值 / 0% 濒危 / 12 项超长道具标签 / 长段对话溢出检验",
    genre: "极限压测 / 防破版验证",
    chapter: "卷九十九 · 极值压测模式",
    location: {
      name: "旧灯塔观测台三层北侧废弃气象仪器室（备用通道已封锁）",
      sector: "SECTOR-B09-EAST-EXTENSION-4421",
      depthOrAlt: "水深 -1,248.75m · 压强 126.4 ATM",
      weather: "特大风暴潮 / 通讯强干扰"
    },
    stats: [
      { key: "hp", label: "体力与负重余量", value: 0, max: 100, unit: "%", status: "danger" },
      { key: "san", label: "精神稳定指数(SAN)", value: 999999, max: 999999, unit: "pt", status: "normal" },
      { key: "tide", label: "距极限满潮倒计时", value: 3, max: 100, unit: "min", status: "danger" },
      { key: "clues", label: "已交叉核验档案", value: 128, max: 128, unit: "份", status: "normal" }
    ],
    inventory: [
      "黄铜怀表(停摆于02:17)",
      "1987潮汐手抄本(缺第8页)",
      "防风煤油打火机",
      "9号锈蚀铜钥匙",
      "加密航道声呐磁带#04",
      "防水油布包裹的旧胶卷",
      "港务局作废通行证",
      "备用电池组×3",
      "手绘东堤暗闸剖面图",
      "红色信号弹(余1)"
    ],
    npcs: [
      { id: "shen", name: "沈砚（前任灯塔总管）", role: "守塔老人 / 关键知情人", trust: 100, mood: "完全信任，准备交出总闸钥匙" },
      { id: "lin", name: "林雾（海洋测绘所）", role: "航道测绘员 / 外部调查员", trust: 5, mood: "高度怀疑，已切断外部无线电联络" }
    ],
    dialogue: [
      {
        id: "d1",
        speaker: "旁白",
        role: "narration",
        time: "02:58",
        text: "这是一段专门用来检验 390×844 手机端与桌面端排版防破版能力的超长叙事段落：暴雨斜打在观测台的弧形玻璃上，仪表盘上所有读数同时跳动，哪怕包含超长编号 PROTOCOL_9981273645_ARCHIVE_OVERFLOW 与密集标点，容器也必须严格零横向滚动、零文字裁切、零按钮错位。"
      },
      {
        id: "d2",
        speaker: "沈砚",
        role: "npc",
        time: "02:59",
        text: "「数据满格也好、归零也罢，你只看布局稳不稳——只要标题不撞状态栏、道具标签自动折行、选项按钮指尖好点，这套界面才算真经得起折腾。」"
      }
    ],
    choices: [
      { id: "c1", label: "执行极限压力测试下的超长选项文案折行与触控区域验证动作", tag: "超长折行", risk: "高" },
      { id: "c2", label: "恢复标准剧情数据", tag: "一键复位", risk: "低" }
    ]
  }
};
