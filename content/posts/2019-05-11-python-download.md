---
title: "Python 下载与安装：从官网获取并验证 Python 3"
date: "2019-05-11T19:26:21-08:00"
lastmod: "2026-12-20T00:00:00+08:00"
slug: "python-download"
url: "/python-download/"
author: "judi0713@sina.com"
categories:
  - "常用工具"
tags:
  - "少儿编程"
  - "工具"
  - "软件"
description: "从 Python 官网选择适合系统的 Python 3 安装程序，完成安装并用终端验证。页面说明 Windows、macOS 与 Linux 的官方入口和常见问题。"
draft: false
---

Python 的安装程序会随 Python 版本和操作系统更新。请从 [Python 官网下载页](https://www.python.org/downloads/) 选择当前受支持的 Python 3 版本，避免使用来历不明的镜像或多年未更新的安装包。

## 选择安装程序

- **Windows**：在官网选择 Windows 下载项。大多数新电脑使用 64 位安装程序。安装向导如提供 **Add python.exe to PATH** 选项，可按需要勾选，之后从命令提示符运行 Python 会更方便。
- **macOS**：从官网选择 macOS 安装程序，并按安装器提示完成安装。
- **Linux**：先查看发行版的软件包管理器和 Python 官方文档。系统工具依赖的 Python 不要随意替换。

Python 2 已停止维护，不适合作为新的学习环境。旧项目若必须使用特定版本，应先确认其依赖和安全风险，再从 Python 官网的版本归档中查找对应资料。

## 验证安装

打开终端或命令提示符检查版本。Windows 可尝试 `py --version`，部分安装方式也支持 `python --version`。macOS 和 Linux 的 python.org 安装版通常使用 `python3 --version`。如果设备安装了多个 Python 版本，可使用带版本号的命令，例如 `python3.14 --version`。

如果命令没有找到 Python，检查安装器中的 PATH 选项，或重新打开终端后再试。系统可能预装多个 Python 版本，确认输出版本与刚安装的版本一致。

## 运行 Turtle 示例

安装 Python 后，可在终端运行 `python3 -m turtledemo`，或替换为 Windows 上实际可用的 `python` / `py` 命令。如果 Turtle 演示窗口能打开，说明图形界面组件可用。Linux 或其他平台若遇到 `_tkinter` 缺失提示，请查看所用 Python 发行方的安装说明。更多用法见 [Python turtle 官方文档](https://docs.python.org/3/library/turtle.html)。

新手也可以从 [Python 官方入门教程](https://docs.python.org/3/tutorial/) 开始，再学习本站的 [Python Turtle 练习题](/category/turtle100/)。
