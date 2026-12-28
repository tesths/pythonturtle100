---
title: "Python Turtle 颜色代码大全：151 个颜色名 + RGB + 十六进制对照表"
date: "2026-12-28T00:00:00+08:00"
lastmod: "2026-12-28T00:00:00+08:00"
slug: "python-turtle-colors"
url: "/python-turtle-colors/"
author: "judi0713@sina.com"
categories:
  - "常用方法索引"
tags:
  - "少儿编程"
description: "Python turtle 颜色代码大全：151 个 turtle 颜色名 + RGB 值 + 十六进制色号，附 pencolor()、fillcolor() 的写法和 colormode(255) 用法。"
draft: false
---

Python Turtle 的 `pencolor()`、`fillcolor()` 和 `color()` 可以直接传**颜色名字**（比如 `red`、`tomato`、`steelblue`），也可以传十六进制色号（`#ff0000`）或 RGB 元组。下面这张表列出 turtle 认识的 151 个颜色名，以及它们的 RGB 和十六进制值，复制代码就能用。

## 三种写法

```python
import turtle as t

t.pencolor("tomato")            # 1）颜色名
t.pencolor("#1e90ff")            # 2）十六进制色号
t.colormode(255)                  #   先切换成 0–255 的 RGB 模式
t.pencolor((46, 139, 87))        # 3）RGB 元组
```

注意：`colormode()` 的默认值是 1.0，这时 RGB 每个通道要在 0.0–1.0 之间；想用 0–255 的整数，要先写 `t.colormode(255)`。

## 常用颜色（速查）

| 颜色 | 颜色名 | 十六进制 |
|---|---|---|
| 红色 | `red` | `#ff0000` |
| 橙色 | `orange` | `#ffa500` |
| 黄色 | `yellow` | `#ffff00` |
| 绿色 | `green` | `#008000` |
| 蓝色 | `blue` | `#0000ff` |
| 紫色 | `purple` | `#800080` |
| 粉色 | `pink` | `#ffc0cb` |
| 白色 | `white` | `#ffffff` |
| 黑色 | `black` | `#000000` |

## 151 个 turtle 颜色名全表

| 颜色名 | 十六进制 | R | G | B | 代码 |
|---|---|---:|---:|---:|---|
| `maroon` | `#800000` | 128 | 0 | 0 | `t.pencolor("maroon")` |
| `DarkRed` | `#8b0000` | 139 | 0 | 0 | `t.pencolor("DarkRed")` |
| `brown` | `#a52a2a` | 165 | 42 | 42 | `t.pencolor("brown")` |
| `firebrick` | `#b22222` | 178 | 34 | 34 | `t.pencolor("firebrick")` |
| `red` | `#ff0000` | 255 | 0 | 0 | `t.pencolor("red")` |
| `IndianRed` | `#cd5c5c` | 205 | 92 | 92 | `t.pencolor("IndianRed")` |
| `RosyBrown` | `#bc8f8f` | 188 | 143 | 143 | `t.pencolor("RosyBrown")` |
| `LightCoral` | `#f08080` | 240 | 128 | 128 | `t.pencolor("LightCoral")` |
| `snow` | `#fffafa` | 255 | 250 | 250 | `t.pencolor("snow")` |
| `MistyRose` | `#ffe4e1` | 255 | 228 | 225 | `t.pencolor("MistyRose")` |
| `salmon` | `#fa8072` | 250 | 128 | 114 | `t.pencolor("salmon")` |
| `tomato` | `#ff6347` | 255 | 99 | 71 | `t.pencolor("tomato")` |
| `DarkSalmon` | `#e9967a` | 233 | 150 | 122 | `t.pencolor("DarkSalmon")` |
| `coral` | `#ff7f50` | 255 | 127 | 80 | `t.pencolor("coral")` |
| `OrangeRed` | `#ff4500` | 255 | 69 | 0 | `t.pencolor("OrangeRed")` |
| `LightSalmon` | `#ffa07a` | 255 | 160 | 122 | `t.pencolor("LightSalmon")` |
| `sienna` | `#a0522d` | 160 | 82 | 45 | `t.pencolor("sienna")` |
| `seashell` | `#fff5ee` | 255 | 245 | 238 | `t.pencolor("seashell")` |
| `SaddleBrown` | `#8b4513` | 139 | 69 | 19 | `t.pencolor("SaddleBrown")` |
| `chocolate` | `#d2691e` | 210 | 105 | 30 | `t.pencolor("chocolate")` |
| `SandyBrown` | `#f4a460` | 244 | 164 | 96 | `t.pencolor("SandyBrown")` |
| `PeachPuff` | `#ffdab9` | 255 | 218 | 185 | `t.pencolor("PeachPuff")` |
| `peru` | `#cd853f` | 205 | 133 | 63 | `t.pencolor("peru")` |
| `linen` | `#faf0e6` | 250 | 240 | 230 | `t.pencolor("linen")` |
| `bisque` | `#ffe4c4` | 255 | 228 | 196 | `t.pencolor("bisque")` |
| `DarkOrange` | `#ff8c00` | 255 | 140 | 0 | `t.pencolor("DarkOrange")` |
| `burlywood` | `#deb887` | 222 | 184 | 135 | `t.pencolor("burlywood")` |
| `AntiqueWhite` | `#faebd7` | 250 | 235 | 215 | `t.pencolor("AntiqueWhite")` |
| `tan` | `#d2b48c` | 210 | 180 | 140 | `t.pencolor("tan")` |
| `NavajoWhite` | `#ffdead` | 255 | 222 | 173 | `t.pencolor("NavajoWhite")` |
| `BlanchedAlmond` | `#ffebcd` | 255 | 235 | 205 | `t.pencolor("BlanchedAlmond")` |
| `PapayaWhip` | `#ffefd5` | 255 | 239 | 213 | `t.pencolor("PapayaWhip")` |
| `moccasin` | `#ffe4b5` | 255 | 228 | 181 | `t.pencolor("moccasin")` |
| `orange` | `#ffa500` | 255 | 165 | 0 | `t.pencolor("orange")` |
| `wheat` | `#f5deb3` | 245 | 222 | 179 | `t.pencolor("wheat")` |
| `OldLace` | `#fdf5e6` | 253 | 245 | 230 | `t.pencolor("OldLace")` |
| `FloralWhite` | `#fffaf0` | 255 | 250 | 240 | `t.pencolor("FloralWhite")` |
| `DarkGoldenrod` | `#b8860b` | 184 | 134 | 11 | `t.pencolor("DarkGoldenrod")` |
| `goldenrod` | `#daa520` | 218 | 165 | 32 | `t.pencolor("goldenrod")` |
| `cornsilk` | `#fff8dc` | 255 | 248 | 220 | `t.pencolor("cornsilk")` |
| `LightGoldenrod` | `#eedd82` | 238 | 221 | 130 | `t.pencolor("LightGoldenrod")` |
| `gold` | `#ffd700` | 255 | 215 | 0 | `t.pencolor("gold")` |
| `LemonChiffon` | `#fffacd` | 255 | 250 | 205 | `t.pencolor("LemonChiffon")` |
| `khaki` | `#f0e68c` | 240 | 230 | 140 | `t.pencolor("khaki")` |
| `PaleGoldenrod` | `#eee8aa` | 238 | 232 | 170 | `t.pencolor("PaleGoldenrod")` |
| `DarkKhaki` | `#bdb76b` | 189 | 183 | 107 | `t.pencolor("DarkKhaki")` |
| `olive` | `#808000` | 128 | 128 | 0 | `t.pencolor("olive")` |
| `yellow` | `#ffff00` | 255 | 255 | 0 | `t.pencolor("yellow")` |
| `LightGoldenrodYellow` | `#fafad2` | 250 | 250 | 210 | `t.pencolor("LightGoldenrodYellow")` |
| `beige` | `#f5f5dc` | 245 | 245 | 220 | `t.pencolor("beige")` |
| `LightYellow` | `#ffffe0` | 255 | 255 | 224 | `t.pencolor("LightYellow")` |
| `ivory` | `#fffff0` | 255 | 255 | 240 | `t.pencolor("ivory")` |
| `OliveDrab` | `#6b8e23` | 107 | 142 | 35 | `t.pencolor("OliveDrab")` |
| `YellowGreen` | `#9acd32` | 154 | 205 | 50 | `t.pencolor("YellowGreen")` |
| `DarkOliveGreen` | `#556b2f` | 85 | 107 | 47 | `t.pencolor("DarkOliveGreen")` |
| `GreenYellow` | `#adff2f` | 173 | 255 | 47 | `t.pencolor("GreenYellow")` |
| `chartreuse` | `#7fff00` | 127 | 255 | 0 | `t.pencolor("chartreuse")` |
| `LawnGreen` | `#7cfc00` | 124 | 252 | 0 | `t.pencolor("LawnGreen")` |
| `DarkGreen` | `#006400` | 0 | 100 | 0 | `t.pencolor("DarkGreen")` |
| `green` | `#008000` | 0 | 128 | 0 | `t.pencolor("green")` |
| `ForestGreen` | `#228b22` | 34 | 139 | 34 | `t.pencolor("ForestGreen")` |
| `lime` | `#00ff00` | 0 | 255 | 0 | `t.pencolor("lime")` |
| `LimeGreen` | `#32cd32` | 50 | 205 | 50 | `t.pencolor("LimeGreen")` |
| `DarkSeaGreen` | `#8fbc8f` | 143 | 188 | 143 | `t.pencolor("DarkSeaGreen")` |
| `LightGreen` | `#90ee90` | 144 | 238 | 144 | `t.pencolor("LightGreen")` |
| `PaleGreen` | `#98fb98` | 152 | 251 | 152 | `t.pencolor("PaleGreen")` |
| `honeydew` | `#f0fff0` | 240 | 255 | 240 | `t.pencolor("honeydew")` |
| `SeaGreen` | `#2e8b57` | 46 | 139 | 87 | `t.pencolor("SeaGreen")` |
| `MediumSeaGreen` | `#3cb371` | 60 | 179 | 113 | `t.pencolor("MediumSeaGreen")` |
| `SpringGreen` | `#00ff7f` | 0 | 255 | 127 | `t.pencolor("SpringGreen")` |
| `MintCream` | `#f5fffa` | 245 | 255 | 250 | `t.pencolor("MintCream")` |
| `MediumSpringGreen` | `#00fa9a` | 0 | 250 | 154 | `t.pencolor("MediumSpringGreen")` |
| `MediumAquamarine` | `#66cdaa` | 102 | 205 | 170 | `t.pencolor("MediumAquamarine")` |
| `aquamarine` | `#7fffd4` | 127 | 255 | 212 | `t.pencolor("aquamarine")` |
| `turquoise` | `#40e0d0` | 64 | 224 | 208 | `t.pencolor("turquoise")` |
| `LightSeaGreen` | `#20b2aa` | 32 | 178 | 170 | `t.pencolor("LightSeaGreen")` |
| `MediumTurquoise` | `#48d1cc` | 72 | 209 | 204 | `t.pencolor("MediumTurquoise")` |
| `DarkSlateGray` | `#2f4f4f` | 47 | 79 | 79 | `t.pencolor("DarkSlateGray")` |
| `DarkSlateGrey` | `#2f4f4f` | 47 | 79 | 79 | `t.pencolor("DarkSlateGrey")` |
| `teal` | `#008080` | 0 | 128 | 128 | `t.pencolor("teal")` |
| `DarkCyan` | `#008b8b` | 0 | 139 | 139 | `t.pencolor("DarkCyan")` |
| `aqua` | `#00ffff` | 0 | 255 | 255 | `t.pencolor("aqua")` |
| `cyan` | `#00ffff` | 0 | 255 | 255 | `t.pencolor("cyan")` |
| `PaleTurquoise` | `#afeeee` | 175 | 238 | 238 | `t.pencolor("PaleTurquoise")` |
| `LightCyan` | `#e0ffff` | 224 | 255 | 255 | `t.pencolor("LightCyan")` |
| `azure` | `#f0ffff` | 240 | 255 | 255 | `t.pencolor("azure")` |
| `DarkTurquoise` | `#00ced1` | 0 | 206 | 209 | `t.pencolor("DarkTurquoise")` |
| `CadetBlue` | `#5f9ea0` | 95 | 158 | 160 | `t.pencolor("CadetBlue")` |
| `PowderBlue` | `#b0e0e6` | 176 | 224 | 230 | `t.pencolor("PowderBlue")` |
| `LightBlue` | `#add8e6` | 173 | 216 | 230 | `t.pencolor("LightBlue")` |
| `DeepSkyBlue` | `#00bfff` | 0 | 191 | 255 | `t.pencolor("DeepSkyBlue")` |
| `SkyBlue` | `#87ceeb` | 135 | 206 | 235 | `t.pencolor("SkyBlue")` |
| `LightSkyBlue` | `#87cefa` | 135 | 206 | 250 | `t.pencolor("LightSkyBlue")` |
| `SteelBlue` | `#4682b4` | 70 | 130 | 180 | `t.pencolor("SteelBlue")` |
| `AliceBlue` | `#f0f8ff` | 240 | 248 | 255 | `t.pencolor("AliceBlue")` |
| `DodgerBlue` | `#1e90ff` | 30 | 144 | 255 | `t.pencolor("DodgerBlue")` |
| `SlateGray` | `#708090` | 112 | 128 | 144 | `t.pencolor("SlateGray")` |
| `SlateGrey` | `#708090` | 112 | 128 | 144 | `t.pencolor("SlateGrey")` |
| `LightSlateGray` | `#778899` | 119 | 136 | 153 | `t.pencolor("LightSlateGray")` |
| `LightSlateGrey` | `#778899` | 119 | 136 | 153 | `t.pencolor("LightSlateGrey")` |
| `LightSteelBlue` | `#b0c4de` | 176 | 196 | 222 | `t.pencolor("LightSteelBlue")` |
| `CornflowerBlue` | `#6495ed` | 100 | 149 | 237 | `t.pencolor("CornflowerBlue")` |
| `RoyalBlue` | `#4169e1` | 65 | 105 | 225 | `t.pencolor("RoyalBlue")` |
| `navy` | `#000080` | 0 | 0 | 128 | `t.pencolor("navy")` |
| `NavyBlue` | `#000080` | 0 | 0 | 128 | `t.pencolor("NavyBlue")` |
| `MidnightBlue` | `#191970` | 25 | 25 | 112 | `t.pencolor("MidnightBlue")` |
| `DarkBlue` | `#00008b` | 0 | 0 | 139 | `t.pencolor("DarkBlue")` |
| `MediumBlue` | `#0000cd` | 0 | 0 | 205 | `t.pencolor("MediumBlue")` |
| `blue` | `#0000ff` | 0 | 0 | 255 | `t.pencolor("blue")` |
| `lavender` | `#e6e6fa` | 230 | 230 | 250 | `t.pencolor("lavender")` |
| `GhostWhite` | `#f8f8ff` | 248 | 248 | 255 | `t.pencolor("GhostWhite")` |
| `SlateBlue` | `#6a5acd` | 106 | 90 | 205 | `t.pencolor("SlateBlue")` |
| `LightSlateBlue` | `#8470ff` | 132 | 112 | 255 | `t.pencolor("LightSlateBlue")` |
| `DarkSlateBlue` | `#483d8b` | 72 | 61 | 139 | `t.pencolor("DarkSlateBlue")` |
| `MediumSlateBlue` | `#7b68ee` | 123 | 104 | 238 | `t.pencolor("MediumSlateBlue")` |
| `MediumPurple` | `#9370db` | 147 | 112 | 219 | `t.pencolor("MediumPurple")` |
| `BlueViolet` | `#8a2be2` | 138 | 43 | 226 | `t.pencolor("BlueViolet")` |
| `indigo` | `#4b0082` | 75 | 0 | 130 | `t.pencolor("indigo")` |
| `DarkOrchid` | `#9932cc` | 153 | 50 | 204 | `t.pencolor("DarkOrchid")` |
| `DarkViolet` | `#9400d3` | 148 | 0 | 211 | `t.pencolor("DarkViolet")` |
| `MediumOrchid` | `#ba55d3` | 186 | 85 | 211 | `t.pencolor("MediumOrchid")` |
| `purple` | `#800080` | 128 | 0 | 128 | `t.pencolor("purple")` |
| `DarkMagenta` | `#8b008b` | 139 | 0 | 139 | `t.pencolor("DarkMagenta")` |
| `fuchsia` | `#ff00ff` | 255 | 0 | 255 | `t.pencolor("fuchsia")` |
| `magenta` | `#ff00ff` | 255 | 0 | 255 | `t.pencolor("magenta")` |
| `violet` | `#ee82ee` | 238 | 130 | 238 | `t.pencolor("violet")` |
| `plum` | `#dda0dd` | 221 | 160 | 221 | `t.pencolor("plum")` |
| `thistle` | `#d8bfd8` | 216 | 191 | 216 | `t.pencolor("thistle")` |
| `orchid` | `#da70d6` | 218 | 112 | 214 | `t.pencolor("orchid")` |
| `VioletRed` | `#d02090` | 208 | 32 | 144 | `t.pencolor("VioletRed")` |
| `MediumVioletRed` | `#c71585` | 199 | 21 | 133 | `t.pencolor("MediumVioletRed")` |
| `DeepPink` | `#ff1493` | 255 | 20 | 147 | `t.pencolor("DeepPink")` |
| `HotPink` | `#ff69b4` | 255 | 105 | 180 | `t.pencolor("HotPink")` |
| `LavenderBlush` | `#fff0f5` | 255 | 240 | 245 | `t.pencolor("LavenderBlush")` |
| `PaleVioletRed` | `#db7093` | 219 | 112 | 147 | `t.pencolor("PaleVioletRed")` |
| `crimson` | `#dc143c` | 220 | 20 | 60 | `t.pencolor("crimson")` |
| `pink` | `#ffc0cb` | 255 | 192 | 203 | `t.pencolor("pink")` |
| `LightPink` | `#ffb6c1` | 255 | 182 | 193 | `t.pencolor("LightPink")` |
| `black` | `#000000` | 0 | 0 | 0 | `t.pencolor("black")` |
| `DimGray` | `#696969` | 105 | 105 | 105 | `t.pencolor("DimGray")` |
| `DimGrey` | `#696969` | 105 | 105 | 105 | `t.pencolor("DimGrey")` |
| `gray` | `#808080` | 128 | 128 | 128 | `t.pencolor("gray")` |
| `grey` | `#808080` | 128 | 128 | 128 | `t.pencolor("grey")` |
| `DarkGray` | `#a9a9a9` | 169 | 169 | 169 | `t.pencolor("DarkGray")` |
| `DarkGrey` | `#a9a9a9` | 169 | 169 | 169 | `t.pencolor("DarkGrey")` |
| `silver` | `#c0c0c0` | 192 | 192 | 192 | `t.pencolor("silver")` |
| `LightGray` | `#d3d3d3` | 211 | 211 | 211 | `t.pencolor("LightGray")` |
| `LightGrey` | `#d3d3d3` | 211 | 211 | 211 | `t.pencolor("LightGrey")` |
| `gainsboro` | `#dcdcdc` | 220 | 220 | 220 | `t.pencolor("gainsboro")` |
| `WhiteSmoke` | `#f5f5f5` | 245 | 245 | 245 | `t.pencolor("WhiteSmoke")` |
| `white` | `#ffffff` | 255 | 255 | 255 | `t.pencolor("white")` |

## 随机颜色和彩虹色

```python
import turtle, random

COLORS = ["red", "orange", "gold", "green", "blue", "purple", "pink"]
turtle.pencolor(random.choice(COLORS))
```

```python
import turtle, colorsys

turtle.colormode(255)
for i in range(360):
    r, g, b = colorsys.hsv_to_rgb(i / 360, 1.0, 1.0)
    turtle.pencolor(int(r*255), int(g*255), int(b*255))
    turtle.forward(2)
    turtle.right(1)
```

## 常见问题

- **turtle 支持多少个颜色名？** — 151 个标准 Tk 颜色名，就是上面这张表。
- **为什么我用 `(255, 0, 0)` 的 RGB 元组报错？** — 默认 colormode 是 1.0，先写 `turtle.colormode(255)`。
- **`rebeccapurple` 不认？** — 它是 CSS 颜色名，Tk 不认识，改用它的十六进制 `#663399`。
- **颜色名区分大小写吗？** — 不区分，`SteelBlue`、`steelblue`、`steel blue` 都是同一种颜色。

## 继续学习

- [Turtle 常用方法索引](/turtle-index/)
- [海龟绘图 100 题](/category/turtle100/)
- [Python 海龟绘图详解——圆和圆弧绘制总结](/draw-circle/)
