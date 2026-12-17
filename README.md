# Mid-Mountain Hotel 酒店管理系统

一个使用原生 HTML、CSS 和 JavaScript 完成的多页面酒店业务原型，包含餐饮、财务、客房和娱乐设施四个主要模块。项目以课程小组作业为基础，后续补充了页面入口、交互状态、资源压缩、在线演示和项目文档。

[在线演示](https://watercat9.github.io/Hotel-Management-System-Mid-Mountain-Hotel/) · [GitHub 仓库](https://github.com/WaterCat9/Hotel-Management-System-Mid-Mountain-Hotel)

> 本项目是纯前端课程原型，不连接真实酒店数据库，也不处理真实支付。页面中的金额、用户、二维码和业务数据均为演示数据。

## 页面预览

![酒店首页](docs/screenshots/home.jpg)

<p align="center">
  <img src="docs/screenshots/finance.jpg" width="49%" alt="财务管理首页">
  <img src="docs/screenshots/status.jpg" width="24%" alt="娱乐设施状态">
  <img src="docs/screenshots/booking-form.jpg" width="24%" alt="设施预订表单">
</p>

## 项目内容

| 模块 | 主要内容 | 交互与状态 |
| --- | --- | --- |
| 餐饮管理 `subsystem1` | 酒店餐饮主页、四家餐厅展示、点餐、订单、餐桌预订、支付、评价和营业统计 | 使用 `localStorage` 保存点餐、预订、评价与模拟支付记录 |
| 财务管理 `subsystem2` | 财务入口、核心指标、收支流水、预算规划和报表页面 | 以静态页面展示财务卡片、表格和指标 |
| 客房管理 `subsystem3` | 房型展示、预订、房态、清洁、报修、库房补给、退房和评价 | 支持房型信息浏览、状态切换与表单演示 |
| 娱乐管理 `subsystem4` | 健身房、SPA、KTV、泳池、棋牌室、设施状态、预约、VIP 中心与反馈 | 使用 `localStorage` 同步设施占用状态；支持会员折扣、积分抵扣和模拟支付 |

首页和子系统选择页位于 `importantPages/`，此外还提供餐饮、客房和娱乐设施的专题展示页。

## 技术实现

- **原生前端**：HTML5 负责页面结构，CSS3 负责视觉样式，JavaScript 负责表单校验、DOM 渲染和页面跳转。
- **多页面组织**：四个业务模块采用相对路径独立组织，保留不同成员开发时的页面结构。
- **样式分层**：公共样式拆分到 `css/base/`、`css/layout/`、`css/components/` 和 `css/pages/`，通过变量统一颜色和字体。
- **浏览器端状态**：餐饮订单、设施占用状态、VIP 价格和支付结果使用 `localStorage` 在页面间传递。
- **静态部署**：使用 GitHub Pages 托管，根目录入口自动跳转到酒店首页。
- **资源优化**：仓库整理时对大尺寸图片和视频副本进行了压缩，原始课程文件保持不变。

## 项目结构

```text
.
├─ index.html                 GitHub Pages 入口
├─ importantPages/            酒店首页、子系统入口和专题展示页
├─ pages/                     登录、注册、找回密码、关于与联系页面
├─ subsystem1/                餐饮管理
├─ subsystem2/                财务管理
├─ subsystem3/                客房管理
├─ subsystem4/                娱乐设施管理
├─ components/                公共导航与页脚片段
├─ css/                       基础、布局、组件和页面样式
├─ js/                        公共脚本
├─ images/                    公共图片资源
└─ docs/screenshots/          README 展示截图
```

当前整理版本包含约 60 个 HTML 页面、46 个 CSS 文件和 30 个 JavaScript 文件。

## 本地运行

项目不需要安装依赖。推荐在项目根目录启动静态服务器：

```bash
python -m http.server 8080
```

然后访问：

```text
http://localhost:8080/
```

也可以直接打开 `index.html` 或 `importantPages/index.html`。

## 使用提示

- 餐饮点餐流程：进入餐饮主页 → 选择餐厅 → 添加菜品 → 查看订单 → 模拟支付。
- 娱乐预约流程：进入娱乐主页 → 选择设施或预订表单 → 提交预订 → 查看设施状态。
- VIP 折扣、积分和模拟支付结果只保存在当前浏览器，不会发送到服务器。
- 清除浏览器站点数据可以恢复演示用的初始状态。

## 项目边界

- 没有后端、数据库、真实登录鉴权和真实支付能力。
- 餐饮与娱乐模块的订单和设施状态只保存在当前浏览器的 `localStorage` 中。
- 财务模块主要用于展示页面设计和静态数据，不参与真实财务计算。
- 项目是课程小组作业，原始页面包含 AI 辅助生成的代码，并经过团队整合、补充与维护。
- 页面中的酒店、餐厅、图片和二维码素材仅用于课程演示，不代表真实商户或支付入口。

## 团队与维护

- 课程小组：WangBoyi（组长）、WangZhenyang、TaoXincheng、GaoYuan
- 仓库维护：WaterCat9(WangBoyi)
- 完成时间：2026 年 6 月
- 后续整理：补全娱乐子系统与餐饮资源、修复入口链接、增加 README 和 GitHub Pages 演示

## License

[MIT](LICENSE)
