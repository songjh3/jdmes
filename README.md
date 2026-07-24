# MES 生产管理系统

基于 Vue 3 + JavaScript + Ant Design Vue 4 构建的制造执行系统（MES）前端项目，覆盖生产管理、质量管理、设备管理、库存管理、基础数据与系统管理等核心业务模块。

## 技术栈

| 技术 | 版本 |
|---|---|
| Vue | ^3.5.13 |
| Vite | ^6.3.5 |
| Ant Design Vue | ^4.2.6 |
| Axios | ^1.7.9 |
| Pinia | ^4.0.2 |
| Vue Router | ^4.5.0 |
| ECharts | ^5.6.0 |
| Day.js | ^1.11.13 |

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务（默认端口 8000）
npm run dev

# 生产构建
npm run build

# 预览构建产物
npm run preview
```

## 项目结构

```
src/
├── api/                    # API 请求层
│   ├── mock/               # Mock 数据（开发模式使用，所有业务数据走 Mock）
│   │   ├── data.js         # 模拟数据集（31 个模块，共 670+ 条数据）
│   │   └── index.js        # Mock Adapter（Axios 自定义 adapter）
│   ├── modules/            # 接口模块
│   │   ├── production.js   # 生产管理
│   │   ├── quality.js      # 质量管理
│   │   ├── equipment.js    # 设备管理
│   │   └── basic-data.js   # 基础数据
│   └── request.js          # Axios 实例 & 拦截器
├── assets/                 # 静态资源与全局样式
│   └── styles/
├── components/             # 通用组件
│   ├── AppTable.vue        # 表格组件
│   ├── FormModal.vue       # 表单弹窗组件
│   ├── SearchPanel.vue     # 搜索面板组件
│   └── StatusTag.vue       # 状态标签组件
├── composables/            # 组合式函数
│   ├── useFormModal.js     # 表单弹窗逻辑
│   ├── usePagination.js    # 分页逻辑
│   └── useTableData.js     # 表格数据加载逻辑
├── layouts/                # 布局组件
│   ├── MainLayout.vue      # 主布局
│   └── components/
│       ├── HeaderBar.vue   # 顶部导航栏
│       └── Sidebar.vue     # 侧边菜单栏
├── router/                 # 路由配置
│   └── index.js
├── stores/                 # Pinia 状态管理
│   ├── app.js              # 应用状态
│   └── user.js             # 用户状态
├── utils/                  # 工具函数
│   ├── constants.js        # 常量/枚举
│   └── format.js           # 格式化函数
└── views/                  # 页面视图
    ├── dashboard/          # 首页仪表盘
    ├── production/         # 生产管理
    ├── quality/            # 质量管理
    ├── equipment/          # 设备管理
    ├── inventory/          # 库存管理
    ├── basic-data/         # 基础数据
    ├── system/             # 系统管理
    ├── reports/            # 业务报表
    ├── esop/               # ESOP管理
    ├── andon/              # 安灯管理
    ├── tooling/            # 工装模具
    ├── traceability/       # 生产追溯
    └── alert/              # 预警通知
```

## 功能模块

### 生产管理
| 页面 | 路由 | 说明 |
|---|---|---|
| 前工序计划 | `/production/pre-process/plan` | 前工序生产计划管理 |
| 前工序工单 | `/production/pre-process/work-order` | 前工序工单跟踪 |
| 前工序车间 | `/production/pre-process/workshop` | 前工序车间维护 |
| 前工序工段 | `/production/pre-process/section` | 前工序工段维护 |
| 前工序班组 | `/production/pre-process/team` | 前工序班组维护 |
| 总装计划 | `/production/assembly/plan` | 总装生产计划 |
| 总装工单 | `/production/assembly/work-order` | 总装工单跟踪 |
| 过站记录 | `/production/assembly/record` | 总装过站记录查询 |
| 总装车间 | `/production/assembly/workshop` | 总装车间维护 |
| 总装产线 | `/production/assembly/line` | 总装产线维护 |
| 产线工位 | `/production/assembly/workstation` | 产线工位维护 |
| 总装班组 | `/production/assembly/team` | 总装班组维护 |
| 关键件记录 | `/production/assembly/key-part` | 关键件绑定记录查询 |
| 关键件替换 | `/production/assembly/key-part-replace` | 关键件替换历史查询 |
| 生产日报 | `/production/daily-report` | 生产日报统计 |

### 质量管理
| 页面 | 路由 | 说明 |
|---|---|---|
| 来料检验 | `/quality/incoming` | 来料 IQC 检验 |
| 过程检验 | `/quality/process` | 过程首检/巡检/抽检 |
| 成品 OQC 检验 | `/quality/oqc` | 成品出厂检验 |
| 检验配置 | `/quality/config` | 检验方案配置 |
| 不合格品处理 | `/quality/ncr` | NCR 处理与返工管理 |

### 设备管理
| 页面 | 路由 | 说明 |
|---|---|---|
| 设备台账 | `/equipment/list` | 设备档案管理 |
| 设备点检 | `/equipment/check` | 设备日常点检 |
| 设备巡检 | `/equipment/patrol` | 设备定期巡检 |
| 设备保养 | `/equipment/maintenance` | 设备保养记录 |
| 备件管理 | `/equipment/spare-parts` | 备件库存与预警 |

### 库存管理
| 页面 | 路由 | 说明 |
|---|---|---|
| 库存列表 | `/inventory/list` | 库存台账，安全库存预警 |
| 库存日志 | `/inventory/log` | 库存变动全记录 |
| 库位管理 | `/inventory/location` | 库位 CRUD |
| 采购入库单 | `/inventory/purchase` | 采购入库主表+明细行 |

### 基础数据
| 页面 | 路由 | 说明 |
|---|---|---|
| 物料管理 | `/basic-data/material` | 物料主数据 |
| 设备管理 | `/basic-data/equipment` | 设备基础数据 |
| BOM管理 | `/basic-data/bom` | 物料清单管理 |
| 首检配置 | `/basic-data/first-inspection` | 首检方案配置 |
| 巡检配置 | `/basic-data/patrol-inspection` | 巡检方案配置 |
| 抽检配置 | `/basic-data/sampling-inspection` | 抽检方案配置 |
| 点检配置 | `/basic-data/equipment-check-config` | 设备点检标准 |
| 巡检配置(设备) | `/basic-data/equipment-patrol-config` | 设备巡检规程 |
| 维保定义 | `/basic-data/equipment-maintenance-def` | 设备维保标准 |
| 周转箱定义 | `/basic-data/transport-box` | 周转箱基础数据 |

### 系统管理
| 页面 | 路由 | 说明 |
|---|---|---|
| 用户管理 | `/system/user` | 系统用户管理 |
| 角色权限 | `/system/role` | 角色与权限分配 |
| 部门管理 | `/system/department` | 部门基础数据 |
| 控制参数 | `/system/params` | 系统控制参数配置 |
| 操作日志 | `/system/log` | 系统操作日志 |

### 其他模块
| 页面 | 路由 | 说明 |
|---|---|---|
| 业务报表 | `/reports/*` | 工单完工/质量/库存周转统计 |
| ESOP管理 | `/esop` | 电子作业指导书管理 |
| 安灯管理 | `/andon` | 安灯触发与响应管理 |
| 工装模具 | `/tooling/*` | 模具台账/点检/维保 |
| 生产追溯 | `/traceability` | 正向/反向追溯 |
| 预警通知 | `/alert` | 系统预警中心 |
| 生产看板 | `/dashboard/production` | 实时生产看板 |

## Mock 数据

项目开发模式使用 **Axios 自定义 Adapter** 实现 Mock 数据拦截，匹配 Mock 路由的请求直接返回模拟数据，不发送网络请求。

- 所有 48 个业务页面均有 Mock 数据，每个模块 ≥10 条记录
- 开发模式自动启用，生产模式不影响
- Mock 数据集中管理在 `src/api/mock/data.js`

### 启用条件

```bash
# 开发模式（默认启用 Mock）
npm run dev
```

Mock 适配器在 `src/api/request.js` 中通过拦截器注入，逻辑在 `src/api/mock/index.js` 中实现。

## 开发说明

### 环境变量

| 变量 | 说明 | 默认值 |
|---|---|---|
| `VITE_API_BASE_URL` | API 基础路径 | `/api` |
| `VITE_APP_TITLE` | 应用标题 | MES 生产管理系统 |

### 代理配置

开发模式下 Vite 将 `/api` 请求代理到 `http://localhost:3000`（见 `vite.config.js`）。由于 Mock 适配器会拦截所有匹配的请求，后端是否启动不影响页面功能。

### 添加新页面

1. 在 `src/views/` 下创建页面组件
2. 在 `src/router/index.js` 中添加路由
3. 在 `src/api/modules/` 中添加 API 接口函数
4. 在 `src/api/mock/data.js` 中添加对应 Mock 数据
5. Mock 路由自动由 `src/api/mock/index.js` 中的 `getMockResponse` 匹配

## 构建部署

```bash
# 生产构建
npm run build

# 产物输出到 dist/ 目录
```
