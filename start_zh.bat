@echo off
echo 正在启动百合战域...
echo.

REM 检查是否存在node_modules文件夹
if not exist "node_modules" (
    echo 检测到依赖未安装，正在安装...
    echo.
    npm install
    if errorlevel 1 (
        echo.
        echo 依赖安装失败！请检查网络连接或尝试以下命令：
        echo npm install --registry https://registry.npmmirror.com
        echo.
        pause
        exit /b 1
    )
    echo.
    echo 依赖安装完成！
    echo.
)

echo 启动游戏...
npm run dev

if errorlevel 1 (
    echo.
    echo 启动失败！请检查错误信息。
    pause
)
