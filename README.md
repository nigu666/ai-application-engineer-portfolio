# 雷雨天｜AI 应用开发作品集

面向 2027 校招，展示 AI 应用集成、AI 辅助开发与业务交互实践。作者为武汉轻工大学软件工程本科生雷雨天。

**[打开在线作品集 →](https://nigu666.github.io/ai-application-engineer-portfolio/)**

**2026-12-02 页面更新** · [更新记录](CHANGELOG.md) · [上版归档 v2026.10.31](https://github.com/nigu666/ai-application-engineer-portfolio/releases/tag/v2026.10.31)

作品集展示五步修图图解、同次执行前后对比和水产 AI 四类处理分支。修图应用的 Windows 安装包单独发布，当前版本为 **v0.1.0**。

## 项目索引

| 项目 | 展示内容 | 入口 |
| --- | --- | --- |
| AI 修图智能体 | 图层与本地编辑、可确认的 AI 计划、异步任务；五步运行图解与前后画面对比 | [案例与图解](https://nigu666.github.io/ai-application-engineer-portfolio/?project=picture#picture-editor) · [源码](https://github.com/nigu666/ai-picture-editor) · [v0.1.0 安装包](https://github.com/nigu666/ai-picture-editor/releases/tag/v0.1.0) |
| 智慧水产 AI 助手 | 移动端设备管理演示，以及 Dify / RAG 和已有业务 API 的四类处理分支 | [新版移动端演示](https://nigu666.github.io/zhihui-shuichan-jiaohu-yuanxing/智慧水产设备管理助手/?v=20261130) · [处理分支与证据](https://nigu666.github.io/ai-application-engineer-portfolio/?project=dify#evidence) |
| 智慧增殖站管理系统 | 生产批次、设备维修与物料管理原型，统一列表、详情及表单交互 | [项目案例](https://nigu666.github.io/ai-application-engineer-portfolio/?project=web#web-detail) · [在线演示](https://nigu666.github.io/zhihui-shuichan-jiaohu-yuanxing/智慧增殖站综合看板/?v=20261202) |
| 数字孪生养殖监控 | 数据驾驶舱布局、图表、视频墙与场景切换等交互原型 | [页面与职责](https://nigu666.github.io/ai-application-engineer-portfolio/#twin-detail) |

首页采用“项目放映厅”布局：真实作品画面配合浅青、暖杏和蓝紫渐变，切换作品时背景同步变化。可用左右按钮、键盘方向键与 Home / End、手机横滑选择作品。修图首屏突出真实截图中的画布与待确认计划，小屏突出画布。两端均可放大完整截图。

顶部以姓名字标呈现个人身份，移除介绍句与通用代码标记，让作品更早进入视野。姓名与主要标题优先使用本机华文行楷；未安装时使用随网站发布的 Long Cang 手写体子集。系统字体不随网站分发，Long Cang 来源与 OFL 许可见 [字体说明](assets/fonts/NOTICE.md)。正文最大宽度为 1240px，正文与控件使用 Segoe UI、微软雅黑等无衬线字体，保持清晰阅读和 1.75px 扁平 SVG 动作图标。

页面提供个人参与、开发过程与版本下载。工程证据支持筛选，图片只在当前项目或筛选结果内切换，支持放大、查看原图细节、恢复适应窗口、方向键切换、Escape 关闭和焦点归还；单图项目不显示翻页按钮。图片查看器提供缩略目录直接选图，手机和短高窗口默认收起目录。查看细节时可在图片区域滚动，切换图片后恢复适应窗口。选中项目写入地址参数，刷新后保留项目选择，既有案例链接仍可定位。

修图案例展示上下文读取、工具规划与校验、人工确认、顺序执行、结果采用与导出五个环节，每步配真实截图和说明。待确认与完成来自同一次本地翻转，步骤从 0/1 变为 1/1，画布从修订 1 更新为修订 2。上下文图取自修订 2，参数图取自已保存的完成记录。演示使用专用展示账号和自制海报。

水产助手支持选择知识问答、设备查询、未找到设备与水质分析四类处理分支，每类三个可点击节点说明分类、检索或调用、结果处理，并对应已有真实运行截图。节点支持上下方向键与 Home/End。它是对既有实现和记录的交互讲解，不在静态作品集执行真实查询。原六项证据筛选保留。

按钮按下、项目选择与作品切入提供即时反馈。顶部细线显示阅读进度，向下阅读后出现返回顶部按钮。GSAP ScrollTrigger 负责舞台退远与案例的一次性出场，不锁定页面滚动；页面尊重系统“减少动态效果”设置，不自动轮播。

前后对比放在五步图解之前，可用鼠标、触屏或键盘调整分界，并分别放大完整截图。图解支持逐步阅读和展开全部，五步页签支持方向键与 Home / End。章节导航随阅读位置更新，项目入口会为悬浮导航预留空间。

底部“技术与实践”简述修图工作台、业务 AI 助手和交互原型使用的技术。

界面维护沿用「02 项目放映厅」。颜色、字体和圆角从 [共享样式](assets/project.css) 取值，交互复用 [页面组件](assets/portfolio.jsx)。

## 角色与证据范围

**AI 修图智能体**通过 AI 辅助实现。我参与需求取舍、模型方案选择、界面反馈、功能验收和开发推进；项目交付包含接口、画布、任务进程与 Docker 安装编排。

修图项目当前是 Windows x64 本机运行版本，需要 Docker Desktop。云端 AI 需使用者自行配置阿里云百炼北京地域密钥、网络和模型权限，并可能产生费用。静态作品集不提供在线修图服务，也不保存或调用任何模型密钥。

**智慧水产 AI 助手**展示通过 Dify 参与的资料整理与 RAG 配置、意图分类、参数提取、设备 ID 映射、已有业务接口调用、JSON 返回处理及异常分支。知识问答引用检索内容，设备与水质数据来自已有业务 API，截图不代表商业规模或性能指标。

移动端公开演示使用示例数据和本地问答。上方 Dify 截图为既有运行证据。Web 与数字孪生案例的职责集中于页面、交互原型和迁移适配，未表述为本人开发完整生产后端、数字孪生引擎或训练识别模型。

## 本地预览

在本仓库与 `zhihui-shuichan-jiaohu-yuanxing` 共同所在的父目录启动静态服务：

```powershell
python -m http.server 8877 --bind 127.0.0.1
```

打开 <http://127.0.0.1:8877/ai-application-engineer-portfolio/>。

保留现有 React 18.3.1 UMD、ReactDOM 18.3.1 与 Babel Standalone 7.26.10 的 CDN 方式，首次加载需要网络；无需 npm 安装或构建。页面样式位于 `assets/project.css`，组件与项目数据位于 `assets/portfolio.jsx`。固定版本 GSAP 3.15.0 及 ScrollTrigger 位于 `assets/vendor/gsap/`，来源与许可链接见同目录 `NOTICE.md`。

原型使用相邻仓库的相对路径，在共同父目录预览及同域 GitHub Pages 部署下可访问。单独将本仓库作为服务根时，需另行提供相邻原型仓库。

## 素材与来源

`assets/ai-picture-editor/workbench.png` 为修图项目实际运行截图，画布采用自制蓝调海报素材。`assets/web-prototype/` 收录智慧增殖站管理系统 UI 与交互验收版的综合看板、生产批次和维修工单截图，页面使用演示数据。

修图项目学习与功能设计参考[编程导航 AI 修图智能体](https://github.com/yuyuanweb/ai-picture-editor)，自行实现部分及第三方许可见[修图项目仓库](https://github.com/nigu666/ai-picture-editor)。智慧水产职责同时参考[原型作品集既有说明](https://github.com/nigu666/zhihui-shuichan-jiaohu-yuanxing)。

## 联系

[3077602965@qq.com](mailto:3077602965@qq.com) · [GitHub 主页](https://github.com/nigu666)

“发送邮件”通过 `mailto:` 打开设备默认邮件应用，预填收件人和作品集联系主题，需访客配置可用邮件应用并自行确认发送。
