# 安装说明

## 系统要求

- Node.js 16.0 或更高版本
- npm 7.0 或更高版本
- Windows 10/11, macOS 10.14+, 或 Linux

## 安装步骤

### 1. 安装依赖

在项目根目录下运行：

```bash
npm install
```

### 2. 启动开发模式

```bash
npm run dev
```

或者使用提供的启动脚本：

**Windows:**
```bash
start.bat
```

**macOS/Linux:**
```bash
./start.sh
```

### 3. 构建应用

```bash
# 构建所有文件
npm run build

# 打包成可执行文件
npm run dist
```

## 故障排除

### 常见问题

1. **端口被占用**
   - 如果3000端口被占用，Vite会自动选择其他端口
   - 检查控制台输出的实际端口号

2. **依赖安装失败**
   - 确保网络连接正常
   - 尝试使用 `npm install --registry https://registry.npmjs.org/`

3. **Electron启动失败**
   - 确保已安装所有依赖
   - 尝试删除 `node_modules` 文件夹后重新安装

### 开发模式说明

开发模式会同时启动：
- Vite开发服务器（渲染进程）
- Electron主进程

修改代码后，渲染进程会自动热重载，主进程需要手动重启。

## 项目结构

```
baihe-game/
├── src/
│   ├── game/           # 游戏核心逻辑
│   ├── main/           # Electron主进程
│   └── renderer/       # React渲染进程
├── package.json
├── start.bat          # Windows启动脚本
├── start.sh           # macOS/Linux启动脚本
└── README.md
```

## 技术栈

- **前端框架**: React 18 + TypeScript
- **样式**: Tailwind CSS
- **桌面应用**: Electron 28
- **构建工具**: Vite 5
- **状态管理**: Zustand

## 许可证

MIT License

