import { VITaskGroup } from './types';

export const GETAI_TASKS: VITaskGroup[] = [
  {
    category: "A-2. 品牌标志 (Logo System)",
    type: "A",
    items: [
      { id: "a2_1", text: "品牌标志优化 (已完成)", completed: true, priority: 'Normal' },
      { id: "a2_2", text: "横板中英文品牌标志 (已完成)", completed: true, priority: 'Normal' },
      { id: "a2_3", text: "标志组合规范 (比例/限制区域/最小尺寸)", completed: false, priority: 'Normal' },
      { id: "a2_4", text: "标志+定位语组合 (比例/限制区域)", completed: false, priority: 'Normal' },
      { id: "a2_5", text: "全色/单色/反白标志背景色控制", completed: false, priority: 'Normal' },
      { id: "a2_6", text: "标志错误用法示例", completed: false, priority: 'Normal' },
      { id: "a2_7", text: "标志不小于原则 (需书面明确参数)", completed: false, highlight: true, priority: 'Normal' }
    ]
  },
  {
    category: "A-3. 品牌颜色规范 (Color System)",
    type: "A",
    items: [
      { id: "a3_1", text: "品牌主色 (已出方案，需打印测试)", completed: false, highlight: true, priority: 'Normal' },
      { id: "a3_2", text: "品牌辅助色", completed: false, priority: 'Normal' }
    ]
  },
  {
    category: "A-4. 辅助图形 (Auxiliary Graphics)",
    type: "A",
    items: [
      { id: "a4_1", text: "辅助图形设计", completed: false, priority: 'Normal' },
      { id: "a4_2", text: "辅助图形色彩规范", completed: false, priority: 'Normal' },
      { id: "a4_3", text: "辅助图形横板/竖版应用展示", completed: false, priority: 'Normal' }
    ]
  },
  {
    category: "B-1. 办公系统 (Office System)",
    type: "B",
    items: [
      { id: "b1_1", text: "名片设计", completed: false, priority: 'Normal' },
      { id: "b1_2", text: "大信封/档案袋/信纸/便笺", completed: false, priority: 'Normal' },
      { id: "b1_3", text: "识别卡 (工作证) / 出入证", completed: false, priority: 'Normal' },
      { id: "b1_4", text: "PPT 首页规范 (核心痛点: 需高端化)", completed: false, highlight: true, priority: "High" },
      { id: "b1_5", text: "PPT 二级页规范", completed: false, priority: "High" },
      { id: "b1_6", text: "PPT 结束页规范", completed: false, priority: "High" }
    ]
  },
  {
    category: "B-2. 公共关系物料 (PR Materials)",
    type: "B",
    items: [
      { id: "b2_1", text: "年会邀请函", completed: false, priority: 'Normal' },
      { id: "b2_2", text: "奖状规范 (29.7cm x 21cm)", completed: false, priority: 'Normal' },
      { id: "b2_3", text: "代理商授权牌", completed: false, priority: 'Normal' }
    ]
  },
  {
    category: "B-3. 服装系统 (Apparel)",
    type: "B",
    items: [
      { id: "b3_1", text: "T恤：正常员工款", completed: false, priority: 'Normal' },
      { id: "b3_2", text: "T恤：新人“攀登者”款 (需做视觉区隔)", completed: false, highlight: true, priority: 'Normal' }
    ]
  },
  {
    category: "B-5. 环境系统 (Environment)",
    type: "B",
    items: [
      { id: "b5_1", text: "玻璃门窗醒示性装饰带规范", completed: false, priority: 'Normal' }
    ]
  }
];

export const PRODUCTS = [
  {
    id: 't18',
    name: 'Guptomes T18 Pro',
    category: 'High-End',
    keySellingPoint: 'No Signal? No Problem.',
    targetMarkets: ['USA', 'Australia', 'New Zealand']
  },
  {
    id: 't16',
    name: 'Guptomes T16 SE',
    category: 'Mid-Range',
    keySellingPoint: 'The Best Value for Modern Hunters',
    targetMarkets: ['Canada', 'Europe']
  },
  {
    id: 'lite',
    name: 'Guptomes Lite',
    category: 'Entry',
    keySellingPoint: 'Essential Tracking for Every Dog',
    targetMarkets: ['South America', 'Southeast Asia']
  }
];

export const SALES_PLANS = [
  {
    region: 'North America',
    gmiScore: 94,
    rationale: 'Mature market with high spending power on hunting gear.',
    complianceCheck: ['FCC Part 95', 'Animal Welfare Act'],
    scripts: [
      { painPoint: 'Lost connection in deep woods', script: 'Unlike cellular trackers, T18 uses direct RF. You are the tower.', psychology: 'Control & Safety' },
      { painPoint: 'Subscription fatigue', script: 'One-time purchase. No monthly fees, ever.', psychology: 'Financial Freedom' }
    ],
    channels: [
       { type: 'Retail', focus: 'Bass Pro / Cabela\'s' },
       { type: 'Online', focus: 'Amazon Launchpad' }
    ],
    phases: [
      {
        phaseName: 'Phase 1: Seed',
        timeframe: 'Q1 2026',
        kpi: '50 Influencer Reviews',
        actions: ['Send units to YouTube hunters', 'Sponsor local hunting clubs'],
        subActions: ['Draft contracts', 'Shipping logistics'],
        managerNote: 'Ensure authentic reviews, not scripted ads.'
      },
      {
        phaseName: 'Phase 2: Scale',
        timeframe: 'Q3 2026',
        kpi: '$2M Revenue',
        actions: ['National PPC Campaign', 'Retail Shelf Space'],
        subActions: ['Google Ads', 'In-store demos']
      }
    ],
    chartData: [
      { name: 'Jan', sales: 20, competitor: 100 },
      { name: 'Feb', sales: 45, competitor: 105 },
      { name: 'Mar', sales: 90, competitor: 102 },
      { name: 'Apr', sales: 160, competitor: 110 },
      { name: 'May', sales: 250, competitor: 115 },
    ]
  },
  {
    region: 'Europe (EU)',
    gmiScore: 78,
    rationale: 'Strict regulations but high ethical standards.',
    complianceCheck: ['CE RED Directive', 'GDPR', 'Ban on Shock Collars (Selected Countries)'],
    scripts: [
      { painPoint: 'Legal compliance concerns', script: 'Our EU version has shock features physically removed to ensure 100% compliance.', psychology: 'Peace of Mind' }
    ],
    channels: [
       { type: 'Distributor', focus: 'Frankonia (Germany)' }
    ],
    phases: [
      {
        phaseName: 'Phase 1: Compliance Audit',
        timeframe: 'Q2 2026',
        kpi: 'CE Certification',
        actions: ['Lab testing', 'Legal review'],
      }
    ],
    chartData: [
      { name: 'Jan', sales: 0, competitor: 60 },
      { name: 'Feb', sales: 0, competitor: 62 },
      { name: 'Mar', sales: 15, competitor: 65 },
      { name: 'Apr', sales: 30, competitor: 60 },
    ]
  }
];

export const RD_TASKS = [
  {
    title: 'High-Gain Antenna Optimization',
    type: 'Hardware',
    impact: 'Critical',
    description: 'Redesigning the internal helix antenna to boost range by 20% without increasing casing size.',
    deadline: '2026-02-15'
  },
  {
    title: 'European "No-Shock" Firmware Lock',
    type: 'Firmware',
    impact: 'Critical',
    description: 'Developing immutable firmware flag that disables shock features based on GPS location (e.g. within Germany borders).',
    deadline: '2026-03-01'
  },
  {
    title: 'ISED Frequency Hopping Algorithm',
    type: 'Compliance',
    impact: 'High',
    description: 'Adjusting FHSS logic to meet Canadian ISED spectrum efficiency requirements.',
    deadline: '2026-04-20'
  },
  {
    title: 'Solar Charging Backplate',
    type: 'Hardware',
    impact: 'Medium',
    description: 'Prototyping a solar-assist backplate for extended field duration.',
    deadline: '2026-06-10'
  }
];