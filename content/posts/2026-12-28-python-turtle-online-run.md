---
title: "Python turtle 在线运行：海龟绘图代码在线编辑器（无需安装）"
date: "2026-12-28T00:00:00+08:00"
lastmod: "2026-12-28T00:00:00+08:00"
slug: "turtle-run"
url: "/turtle-run/"
author: "judi0713@sina.com"
categories:
  - "海龟绘图详解"
tags:
  - "少儿编程"
description: "Python turtle 在线运行：不用安装 Python，在浏览器里直接写海龟绘图代码、点运行看效果。附可直接运行的示例、常用命令和改写练习。"
runnerCode: |
  import turtle as t

  t.color("red")
  t.begin_fill()
  for i in range(4):
      t.fd(100)
      t.rt(90)
  t.end_fill()
draft: false
---

**Python turtle 在线运行**：不用在电脑上装 Python，也不用装任何软件，在浏览器里直接把代码贴进上面的编辑框，点「运行」就能看到海龟画图的效果。改一改数字再点运行，立刻看到新图形。

## Python turtle 在线运行怎么用

1. 在下面的「在线运行」编辑框里写代码（默认已经写好一段可运行示例）。
2. 点「运行」，右侧画布就会海龟画图。
3. 想改图形？改数字（边长、角度、次数）再点「运行」看效果。
4. 点「复制代码」可以把代码复制到自己的电脑上运行。

## 可直接复制的 turtle 示例

### 正方形（循环 4 次，右转 90 度）

```python
import turtle as t

for i in range(4):
    t.fd(100)
    t.rt(90)
```

### 圆形（circle 一行画圆）

```python
import turtle as t

t.circle(100)
```

### 五角星（每次右转 144 度）

```python
import turtle as t

for i in range(5):
    t.fd(100)
    t.rt(144)
```

## 在线运行会不会卡

不会。这段代码在浏览器的画布上执行，用的是和本机完全一样的 Turtle 命令（`fd`、`rt`、`circle` 等），运行结果就是海龟绘图的效果。

## 常见问题

- **在线运行需要安装 Python 吗？** 不需要。把代码贴进上面的编辑框，点运行就可以。
- **报错了怎么办？** 先检查代码有没有写错：`import turtle as t` 要先写，`t.fd()` 里的括号和字母都要对。
- **能把在线运行的代码带到自己电脑吗？** 可以。点「复制代码」，再到本机的 Python 环境里运行。

## 继续学习

- [海龟绘图 100 题](/category/turtle100/) —— 按题号练习，113 道题每道都能在线运行。
- [Turtle 常用方法索引](/turtle-index/) —— 查 `forward`、`circle`、`pencolor` 的用法与示例。
- [Python Turtle 画圆（第 22 题）](/turtle100-22/) —— 用循环法画圆的完整步骤。
