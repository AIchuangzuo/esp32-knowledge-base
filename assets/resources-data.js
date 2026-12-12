/* ==========================================================================
   资源库数据
   GitHub 数字取自 GitHub API，抓取时间 2026-12-03。
   s = stars，a = 最近活动（updated_at 日期），c = 分类，zh = 中文项目
   分类：official 官方 · sdk 框架 · lib 库与组件 · tool 工具链
         project 项目与成品 · video 视频 · community 社区
   ========================================================================== */
window.ESP32_RESOURCES = [

  /* ---------------- 官方文档 ---------------- */
  { t:"ESP-IDF 编程指南 v6.1.1", u:"https://docs.espressif.com/projects/esp-idf/en/v6.1.1/esp32/index.html",
    d:"官方 SDK 文档。左上角可切换目标芯片，切到别的型号后 API 清单会跟着变——查 API 前先确认右上角型号对不对。",
    c:["official"], a:"2026-11-16" },

  { t:"ESP-IDF API 参考", u:"https://docs.espressif.com/projects/esp-idf/en/v6.1.1/esp32/api-reference/index.html",
    d:"按子系统分章：网络协议栈、蓝牙、外设驱动、存储、系统 API。找某个函数在哪个头文件，从这里进最快。",
    c:["official"] },

  { t:"Arduino-ESP32 文档", u:"https://docs.espressif.com/projects/arduino-esp32/en/latest/",
    d:"Arduino 核心的官方文档。注意页面上写「基于 ESP-IDF 5.5」，而 4.0.0 的 Release 说明写的是 6.1.1，两处口径不一致，以 Release 为准。",
    c:["official"] },

  { t:"MicroPython ESP32 快速参考", u:"https://docs.micropython.org/en/latest/esp32/quickref.html",
    d:"板上 REPL 到手就能用的那种文档。引脚名、PWM、ADC、I2C 扫描几行代码搞定，适合先验证硬件再决定要不要上 C。",
    c:["official"] },

  { t:"ESP 组件注册中心", u:"https://components.espressif.com/",
    d:"官方组件仓库。看到需要的组件直接 idf.py add-dependency 拉，不用手动 clone 再改 CMakeLists。",
    c:["official"] },

  { t:"ESP32 芯片产品页", u:"https://www.espressif.com/en/products/socs/esp32",
    d:"规格总入口。判断某型号有没有 DAC、CAN、摄像头并口，最终要落到这里的 datasheet 上。",
    c:["official"] },

  { t:"esp-dev-kits", u:"https://github.com/espressif/esp-dev-kits",
    d:"官方开发板的原理图、PCB、出厂固件。查「这个脚到底接了什么」比猜快得多。",
    c:["official"], s:659, a:"2026-12-01" },

  { t:"kicad-libraries", u:"https://github.com/espressif/kicad-libraries",
    d:"乐鑫官方 KiCad 符号与封装库。自己画板子时省掉对引脚定义的时间。",
    c:["official"], s:1452, a:"2026-11-30" },

  /* ---------------- 开发框架 ---------------- */
  { t:"espressif/esp-idf", u:"https://github.com/espressif/esp-idf",
    d:"官方主框架。能力覆盖最全，新特性先落这里。学习曲线比 Arduino 陡，但出问题时能改到最底层。",
    c:["sdk"], s:19663, a:"2026-12-03" },

  { t:"espressif/arduino-esp32", u:"https://github.com/espressif/arduino-esp32",
    d:"Arduino 核心。setup/loop 起步最快，库生态最大。注意它底下仍是 IDF，混用两套 API 会撞。",
    c:["sdk"], s:17844, a:"2026-12-03" },

  { t:"micropython/micropython", u:"https://github.com/micropython/micropython",
    d:"板上跑 Python。改一行不用重新编译烧录，验证想法最快。esp32 port 基于 IDF 5.5.2，和主线不是一代。",
    c:["sdk"], s:22251, a:"2026-12-03" },

  { t:"tinygo-org/tinygo", u:"https://github.com/tinygo-org/tinygo",
    d:"用 Go 写单片机。goroutine 那套并发模型在小板上意外好用，但驱动覆盖不如 C 全。",
    c:["sdk"], s:18155, a:"2026-12-03" },

  { t:"platformio/platformio-core", u:"https://github.com/platformio/platformio-core",
    d:"跨框架的构建工具。一个 platformio.ini 管多个环境，Arduino 和 IDF 项目能在同一个仓库里共存。",
    c:["sdk","tool"], s:9649, a:"2026-12-02" },

  { t:"esp-rs/esp-hal", u:"https://github.com/esp-rs/esp-hal",
    d:"Rust 的 no_std 硬件抽象层。类型系统能挡掉一批引脚复用错误，代价是编译慢、生态还在长。",
    c:["sdk"], s:2226, a:"2026-12-02" },

  { t:"nodemcu/nodemcu-firmware", u:"https://github.com/nodemcu/nodemcu-firmware",
    d:"Lua 固件。有交互式串口，边敲边看结果。老项目多，新项目少有人选了。",
    c:["sdk"], s:7966, a:"2026-12-03" },

  { t:"atomvm/AtomVM", u:"https://github.com/atomvm/AtomVM",
    d:"跑 Erlang/Elixir 的小虚拟机。进程模型天生适合多节点，但性能和内存都要打折。",
    c:["sdk"], s:2275, a:"2026-12-03" },

  { t:"microsoft/devicescript", u:"https://github.com/microsoft/devicescript",
    d:"TypeScript 写设备。仓库已归档，别用在会长期维护的项目上，但读它的驱动实现仍有参考价值。",
    c:["sdk"], s:3442, a:"2026-11-28", arch:true },

  { t:"ailyProject/aily-builder", u:"https://github.com/ailyProject/aily-builder",
    d:"Arduino 编译加速 CLI。小项目提五成、大项目提八成，反复改一行烧一次的场合能省出真实时间。",
    c:["sdk","tool"], s:2327, a:"2026-12-02" },

  /* ---------------- 库与组件 ---------------- */
  { t:"lvgl/lvgl", u:"https://github.com/lvgl/lvgl",
    d:"嵌入式 GUI 事实标准。控件全、有设计器。吃 RAM，配 SPI 屏要先算好帧缓冲放哪。",
    c:["lib"], s:25318, a:"2026-12-03" },

  { t:"wled/WLED", u:"https://github.com/wled/WLED",
    d:"灯带控制固件。开箱有 Web 界面、特效、音频同步。想改逻辑的话，它的源码也是学 RMT 驱动的好材料。",
    c:["lib","project"], s:19157, a:"2026-12-02" },

  { t:"FastLED/FastLED", u:"https://github.com/FastLED/FastLED",
    d:"WS2812 之类可寻址灯带的库。比手写 RMT 省事，但时序紧的场合要确认它是否用上了硬件外设。",
    c:["lib"], s:7542, a:"2026-12-01" },

  { t:"bblanchon/ArduinoJson", u:"https://github.com/bblanchon/ArduinoJson",
    d:"嵌入式 JSON 库。和上位机对接基本绕不开。注意它默认用静态内存池，大文档要先算容量。",
    c:["lib"], s:7255, a:"2026-12-02" },

  { t:"Bodmer/TFT_eSPI", u:"https://github.com/Bodmer/TFT_eSPI",
    d:"TFT 屏驱动库，支持多种驱动 IC。引脚靠改 User_Setup.h 配置，第一次接屏最容易卡在这一步。",
    c:["lib"], s:4988, a:"2026-12-03" },

  { t:"crankyoldgit/IRremoteESP8266", u:"https://github.com/crankyoldgit/IRremoteESP8266",
    d:"红外收发，内置上千种设备的协议码。空调这种长帧协议它也覆盖了。",
    c:["lib"], s:3685, a:"2026-12-02" },

  { t:"T-vK/ESP32-BLE-Keyboard", u:"https://github.com/T-vK/ESP32-BLE-Keyboard",
    d:"把板子做成 BLE 键盘/鼠标。注意只能做 BLE，不是经典蓝牙 HID。",
    c:["lib"], s:3210, a:"2026-12-02" },

  { t:"pschatzmann/ESP32-A2DP", u:"https://github.com/pschatzmann/ESP32-A2DP",
    d:"蓝牙音频。做接收器或发送器都行。A2DP 属经典蓝牙，只有经典 ESP32 支持，S3/C3 上没有这条路。",
    c:["lib"], s:2826, a:"2026-12-02" },

  { t:"earlephilhower/ESP8266Audio", u:"https://github.com/earlephilhower/ESP8266Audio",
    d:"软解 MP3/AAC/FLAC/OGG 输出到 I2S。名字带 8266 但 ESP32 一样能用。",
    c:["lib"], s:2418, a:"2026-12-02" },

  { t:"HomeSpan/HomeSpan", u:"https://github.com/HomeSpan/HomeSpan",
    d:"HomeKit 配件库，不用 Apple 开发者账号。配对码、桥接、多服务都在库里处理掉了。",
    c:["lib"], s:2236, a:"2026-12-02" },

  { t:"jgromes/RadioLib", u:"https://github.com/jgromes/RadioLib",
    d:"通用无线芯片库，LoRa/SX126x/FM 都覆盖。要在 ESP32 之外再挂一颗射频芯片时先看它支持不支持。",
    c:["lib"], s:2679, a:"2026-12-02" },

  { t:"vshymanskyy/TinyGSM", u:"https://github.com/vshymanskyy/TinyGSM",
    d:"接 4G/NB-IoT 模组发数据。没有 WiFi 的现场靠它，AT 指令的坑它替你踩过一遍。",
    c:["lib"], s:2232, a:"2026-11-29" },

  { t:"gioblu/PJON", u:"https://github.com/gioblu/PJON",
    d:"轻量多主总线协议，能跑在单根线上。设备少、线少、又不想上 RS485 的场合可以考虑。",
    c:["lib"], s:2836, a:"2026-12-02" },

  { t:"espressif/esp32-camera", u:"https://github.com/espressif/esp32-camera",
    d:"官方摄像头驱动，OV2640/OV3660 等。S3 有专用并口，经典 ESP32 走的是取巧路径，帧率差一截。",
    c:["lib"], s:2861, a:"2026-12-02" },

  { t:"espressif/esp-sr", u:"https://github.com/espressif/esp-sr",
    d:"离线语音识别与唤醒词。要 PSRAM、要挑型号，模型占 Flash 不小。",
    c:["lib"], s:1599, a:"2026-12-03" },

  { t:"espressif/esp-dl", u:"https://github.com/espressif/esp-dl",
    d:"官方深度学习推理库。S3 有向量指令，跑量化模型才有意义；其他型号基本只能做玩具级推理。",
    c:["lib"], s:1248, a:"2026-12-03" },

  { t:"espressif/esp-tflite-micro", u:"https://github.com/espressif/esp-tflite-micro",
    d:"TensorFlow Lite Micro 的乐鑫移植。想把 PC 上训好的模型搬上板，走这条路。",
    c:["lib"], s:725, a:"2026-12-01" },

  { t:"espressif/esp-dsp", u:"https://github.com/espressif/esp-dsp",
    d:"DSP 库：FFT、滤波、矩阵。做振动分析、音频处理时比自己写循环快一个量级。",
    c:["lib"], s:728, a:"2026-12-02" },

  { t:"espressif/esp-mqtt", u:"https://github.com/espressif/esp-mqtt",
    d:"IDF 自带的 MQTT 客户端。QoS、遗嘱、TLS 都有，配 broker 时对照它的选项表改。",
    c:["lib"], s:765, a:"2026-12-01" },

  { t:"espressif/esp-now", u:"https://github.com/espressif/esp-now",
    d:"无连接的点对点协议，不需要路由器。延迟低，但单包有长度上限，不能跨网段。",
    c:["lib"], s:824, a:"2026-12-01" },

  { t:"espressif/esp-adf", u:"https://github.com/espressif/esp-adf",
    d:"音频开发框架，播放器/录音/回声消除成套。基于 IDF，版本要跟 IDF 对上。",
    c:["lib"], s:2351, a:"2026-12-02" },

  { t:"espressif/esp-iot-solution", u:"https://github.com/espressif/esp-iot-solution",
    d:"外设驱动与方案合集：USB、屏、传感器、电机。找不到官方组件时先来这翻。",
    c:["lib"], s:2757, a:"2026-12-03" },

  { t:"espressif/esp-bsp", u:"https://github.com/espressif/esp-bsp",
    d:"各官方开发板的板级支持包。拿到一块官方板，先看有没有对应 BSP，能省掉全部引脚配置。",
    c:["lib"], s:479, a:"2026-12-03" },

  { t:"espressif/esp-who", u:"https://github.com/espressif/esp-who",
    d:"人脸检测与识别。要摄像头 + PSRAM，实测帧率看具体型号。",
    c:["lib"], s:2188, a:"2026-12-01" },

  /* ---------------- 工具链 ---------------- */
  { t:"espressif/esptool", u:"https://github.com/espressif/esptool",
    d:"烧录与读芯片信息的命令行工具。第一条该跑的命令是 esptool.py chip_id，先确认手上是什么型号。",
    c:["tool"], s:6584, a:"2026-12-02" },

  { t:"Wokwi 在线仿真", u:"https://wokwi.com/",
    d:"浏览器里跑 ESP32，不用接线。适合验证逻辑和演示，但时序、功耗、模拟量都和真板有差距。",
    c:["tool"] },

  { t:"PlatformIO 主页", u:"https://platformio.org/",
    d:"装在 VS Code 里的嵌入式开发环境。库管理比 Arduino IDE 清楚，多环境切换是它的强项。",
    c:["tool"] },

  { t:"espressif/vscode-esp-idf-extension", u:"https://github.com/espressif/vscode-esp-idf-extension",
    d:"官方 VS Code 插件。配置、编译、烧录、监视串口在侧栏里一条龙，不用记 idf.py 参数。",
    c:["tool"], s:1496, a:"2026-12-01" },

  { t:"espressif/openocd-esp32", u:"https://github.com/espressif/openocd-esp32",
    d:"JTAG 调试用的 OpenOCD 分支。能单步、能看变量、能设断点——串口打印查不出的问题靠它。",
    c:["tool"], s:480, a:"2026-11-22" },

  { t:"espressif/esptool-js", u:"https://github.com/espressif/esptool-js",
    d:"WebSerial 版烧录工具，网页里直接刷固件。给客户做「插上就能升级」的页面时用得上。",
    c:["tool"], s:571, a:"2026-11-29" },

  { t:"espressif/esp-serial-flasher", u:"https://github.com/espressif/esp-serial-flasher",
    d:"让另一颗 MCU 给 ESP32 烧固件。产品里 ESP32 只是协处理器时，升级链路要靠它。",
    c:["tool"], s:574, a:"2026-12-01" },

  { t:"espressif/esp-emulator", u:"https://github.com/espressif/esp-emulator",
    d:"官方出的 ESP32 系列仿真器，较新。不接板子跑固件，CI 里做冒烟测试可以省硬件。",
    c:["tool"], s:598, a:"2026-12-02" },

  { t:"velxio 浏览器仿真", u:"https://github.com/davidmonterocrespo24/velxio",
    d:"支持 19 块板子的浏览器仿真，含 ESP32-C3。和 Wokwi 同类，可本地部署。",
    c:["tool"], s:4164, a:"2026-12-03" },

  /* ---------------- 项目与成品 ---------------- */
  { t:"78/xiaozhi-esp32", u:"https://github.com/78/xiaozhi-esp32",
    d:"基于 MCP 的语音助手，跑在 ESP32-S3 上。国内影响最大的 ESP32 开源项目之一，硬件方案、固件、服务端都公开。",
    c:["project"], s:34139, a:"2026-12-03", zh:true },

  { t:"xinnan-tech/xiaozhi-esp32-server", u:"https://github.com/xinnan-tech/xiaozhi-esp32-server",
    d:"小智的服务端。想把语音链路整套搬到自己的服务器上，从这个仓库起。",
    c:["project"], s:11485, a:"2026-12-03", zh:true },

  { t:"huangjunsen0406/py-xiaozhi", u:"https://github.com/huangjunsen0406/py-xiaozhi",
    d:"小智的 Python 客户端/生态实现，跨平台。理解协议交互过程比读 C 固件省力。",
    c:["project"], s:3572, a:"2026-12-02", zh:true },

  { t:"esphome/esphome", u:"https://github.com/esphome/esphome",
    d:"用 YAML 配置生成固件。传感器接上、写几行配置、OTA 推下去，不写一行 C。Home Assistant 用户的主力方案。",
    c:["project","sdk"], s:12234, a:"2026-12-03" },

  { t:"arendst/Tasmota", u:"https://github.com/arendst/Tasmota",
    d:"成品设备刷机固件。插座、灯、传感器刷完就有 Web 界面和 MQTT，十几年积累的兼容列表。",
    c:["project"], s:25055, a:"2026-12-02" },

  { t:"espressif/esp-claw", u:"https://github.com/espressif/esp-claw",
    d:"官方出的 IoT AI Agent 框架，较新。想在板上接大模型能力，先看官方这条线怎么走。",
    c:["project"], s:2437, a:"2026-12-03" },

  { t:"meshtastic/firmware", u:"https://github.com/meshtastic/firmware",
    d:"LoRa 离网 mesh 通信固件。无基站、无运营商，靠节点互相转发。户外场景成熟度高。",
    c:["project"], s:8670, a:"2026-12-03" },

  { t:"crosspoint-reader", u:"https://github.com/crosspoint-reader/crosspoint-reader",
    d:"开源电子书阅读器固件，墨水屏 + EPUB。做低功耗显示类产品的完整参考。",
    c:["project"], s:9083, a:"2026-12-03" },

  { t:"lmarzen/esp32-weather-epd", u:"https://github.com/lmarzen/esp32-weather-epd",
    d:"低功耗墨水屏天气牌。深睡周期、局部刷新、电池续航都做了，功耗设计的现成样本。",
    c:["project"], s:6379, a:"2026-12-02" },

  { t:"sqfmi/Watchy", u:"https://github.com/sqfmi/Watchy",
    d:"开源墨水屏手表。硬件开源，能看清在小体积、小电池下怎么取舍。",
    c:["project"], s:2886, a:"2026-12-03" },

  { t:"0015/ThatProject", u:"https://github.com/0015/ThatProject",
    d:"大量 ESP32 实战例程，摄像头、LVGL、MQTT、Firebase 都有。适合按需翻代码。",
    c:["project"], s:2494, a:"2026-12-03" },

  { t:"nkolban/esp32-snippets", u:"https://github.com/nkolban/esp32-snippets",
    d:"Kolban 的代码片段合集，覆盖了大量 IDF 的边角用法。年代久但思路仍成立。",
    c:["project"], s:2525, a:"2026-11-30" },

  { t:"makerspet/oomwoo", u:"https://github.com/makerspet/oomwoo",
    d:"开源扫地机器人，ESP32 + ROS2 + 激光雷达。多传感器协同与运动控制的完整系统。",
    c:["project"], s:13299, a:"2026-12-03" },

  { t:"okalachev/flix", u:"https://github.com/okalachev/flix",
    d:"从零做一台 ESP32 四轴。配平、PID、MAVLink 都写了，是理解控制回路的好材料。",
    c:["project"], s:2579, a:"2026-12-02" },

  { t:"espressif/esp-drone", u:"https://github.com/espressif/esp-drone",
    d:"官方四轴固件。比 flix 完整，带遥控与地面站对接。",
    c:["project"], s:2344, a:"2026-12-02" },

  { t:"ExpressLRS/ExpressLRS", u:"https://github.com/ExpressLRS/ExpressLRS",
    d:"高性能开源遥控链路，用 LoRa 芯片做低延迟。穿越机圈在用，延迟指标是它的立身之本。",
    c:["project"], s:5528, a:"2026-12-02" },

  { t:"geo-tp/ESP32-Bit-Pirate", u:"https://github.com/geo-tp/ESP32-Bit-Pirate",
    d:"把板子做成多协议硬件调试器，网页 CLI 操作：I2C、SPI、UART、JTAG、CAN。手边没有逻辑分析仪时顶用。",
    c:["project","tool"], s:6469, a:"2026-12-03" },

  { t:"cifertech/ESP32-DIV", u:"https://github.com/cifertech/ESP32-DIV",
    d:"无线测试工具箱，带屏和按键的独立设备形态。做无线相关验证时的参考硬件设计。",
    c:["project"], s:4450, a:"2026-12-03" },

  { t:"justcallmekoko/ESP32Marauder", u:"https://github.com/justcallmekoko/ESP32Marauder",
    d:"WiFi/蓝牙安全测试套件。只在授权范围内用；它的代码也展示了 WiFi 帧层的操作方式。",
    c:["project"], s:13318, a:"2026-12-03" },

  { t:"risinek/esp32-wifi-penetration-tool", u:"https://github.com/risinek/esp32-wifi-penetration-tool",
    d:"WiFi 安全研究工具，握手包捕获与 PMKID。授权测试用；能看清 802.11 帧结构。",
    c:["project"], s:3189, a:"2026-12-03" },

  { t:"martin-ger/esp32_nat_router", u:"https://github.com/martin-ger/esp32_nat_router",
    d:"把 ESP32 做成 NAT 路由器/防火墙。一根网线转 WiFi，或反过来，几十块钱解决现场联网。",
    c:["project"], s:2310, a:"2026-12-02" },

  { t:"M-Abozaid/esp32-c3-adblock", u:"https://github.com/M-Abozaid/esp32-c3-adblock",
    d:"在 2 美元的 C3 上做 DNS 广告拦截，53 万条域名压成 40 位哈希存在 Flash 里二分查找。资源受限下的数据结构范例。",
    c:["project"], s:3706, a:"2026-12-03" },

  { t:"dchristl/macless-haystack", u:"https://github.com/dchristl/macless-haystack",
    d:"自己做 AirTag，不需要 Apple 设备。逆向 FindMy 广播帧的实现。",
    c:["project"], s:2274, a:"2026-12-03" },

  { t:"awawa-dev/HyperHDR", u:"https://github.com/awawa-dev/HyperHDR",
    d:"屏幕氛围灯系统，HDR 色彩管线。ESP32 侧做灯带接收端，主机侧做采屏。",
    c:["project"], s:2355, a:"2026-12-03" },

  { t:"1technophile/OpenMQTTGateway", u:"https://github.com/1technophile/OpenMQTTGateway",
    d:"把 433M、红外、BLE、小米传感器统一转成 MQTT。老设备接入智能家居的桥。",
    c:["project"], s:4135, a:"2026-12-01" },

  { t:"blinker-iot/blinker-library", u:"https://github.com/blinker-iot/blinker-library",
    d:"国内物联网接入库，带 App 端。几行代码就能用手机控制，适合做演示原型。",
    c:["project","lib"], s:5216, a:"2026-12-02", zh:true },

  { t:"Blynk-Technologies/blynk-library", u:"https://github.com/Blynk-Technologies/blynk-library",
    d:"另一个带 App 的 IoT 平台库。免费额度有限，长期产品要算成本。",
    c:["project","lib"], s:4007, a:"2026-12-02" },

  { t:"RavenSystem/esp-homekit-devices", u:"https://github.com/RavenSystem/esp-homekit-devices",
    d:"给成品设备加原生 HomeKit 支持。刷完在 iPhone 家庭 App 里直接出现。",
    c:["project"], s:3020, a:"2026-12-02" },

  { t:"ace-trump-tech/MindPaw", u:"https://github.com/ace-trump-tech/MindPaw",
    d:"桌面四足机器狗，语音、手势、网页遥控。舵机控制与步态实现可读。",
    c:["project"], s:2819, a:"2026-12-03", zh:true },

  { t:"HermannBjorgvin/Clawdmeter", u:"https://github.com/HermannBjorgvin/Clawdmeter",
    d:"用 ESP32 做的小屏，显示 Claude Code 的用量。小而完整的「桌面小工具」范例。",
    c:["project"], s:2389, a:"2026-12-02" },

  { t:"onehumanbeing/esp32-iphone-agent", u:"https://github.com/onehumanbeing/esp32-iphone-agent",
    d:"用 ESP32-S3 做 AirPlay 画面 + USB HID，让模型操作真实 iPhone。跨协议拼装的典型。",
    c:["project"], s:5834, a:"2026-12-03" },

  { t:"jyjblrd/Low-Cost-Mocap", u:"https://github.com/jyjblrd/Low-Cost-Mocap",
    d:"低成本动作捕捉，多个 ESP32 节点同步。多机时间同步怎么做的，值得看。",
    c:["project"], s:2704, a:"2026-12-01" },

  { t:"espressif/esp-matter", u:"https://github.com/espressif/esp-matter",
    d:"Matter 协议 SDK。要接智能家居生态且型号支持 802.15.4 才走得通。",
    c:["project","lib"], s:1116, a:"2026-11-28" },

  { t:"espressif/esp-csi", u:"https://github.com/espressif/esp-csi",
    d:"WiFi 信道状态信息应用：室内定位、人体存在检测。用信号本身当传感器。",
    c:["project"], s:1775, a:"2026-12-02" },

  { t:"espressif/esp-at", u:"https://github.com/espressif/esp-at",
    d:"AT 指令固件。ESP32 当 WiFi 模块给别的 MCU 用时的标准方案，出厂默认固件就是它。",
    c:["project"], s:1331, a:"2026-12-02" },

  { t:"espressif/esp-box", u:"https://github.com/espressif/esp-box",
    d:"带屏带麦的官方 AIoT 开发板。语音交互产品的参考硬件与例程。",
    c:["project"], s:1355, a:"2026-12-02" },

  { t:"espressif/esp-brookesia", u:"https://github.com/espressif/esp-brookesia",
    d:"面向 AIoT 的人机交互框架，较新。做带屏产品的 UI 组织方式可以参考。",
    c:["project","lib"], s:867, a:"2026-12-02" },

  { t:"espressif/esp32-nesemu", u:"https://github.com/espressif/esp32-nesemu",
    d:"FC 模拟器概念验证。看点在极限压榨性能，而不是游戏本身。",
    c:["project"], s:644, a:"2026-11-25" },

  { t:"espressif/esp-mdf", u:"https://github.com/espressif/esp-mdf",
    d:"Mesh 开发框架。已归档、限维护，新项目建议改用 esp-mesh-lite。",
    c:["project"], s:829, a:"2026-10-29", arch:true },

  /* ---------------- 视频 ---------------- */
  { t:"【正点原子】ESP32 快速入门开发秘籍（IDF 版）", u:"https://www.bilibili.com/video/av115841492324770",
    d:"真人出镜，从装环境到跑例程走一遍。IDF 版，适合完全没接触过乐鑫工具链的人。",
    c:["video"], zh:true },

  { t:"【乐鑫学院】ESP32：OTA 升级介绍", u:"https://www.bilibili.com/video/av456180486",
    d:"官方讲 OTA 的机制与分区。看之前先读文档 06 篇，视频里对回滚讲得比较快。",
    c:["video"], zh:true },

  { t:"全程录像加解说，手把手带你画个 ESP32 开发板", u:"https://www.bilibili.com/video/av117183854219411",
    d:"从原理图到布线完整画一遍。想看官方开发板为什么那样布局，比读文档直观。",
    c:["video"], zh:true },

  { t:"ESP32 最小系统开发板设计教程", u:"https://www.bilibili.com/video/av115802585956862",
    d:"最小系统该有的部分：供电、复位、启动模式、天线净空。自己画板前必看。",
    c:["video"], zh:true },

  { t:"ESP32-WROOM-32 开发板 Arduino 操作视频", u:"https://www.bilibili.com/video/av647122967",
    d:"Arduino IDE 下的基础操作，装上核心、选板、烧录。",
    c:["video"], zh:true },

  { t:"涂鸦开发挑战：TuyaOpen 框架 + ESP32", u:"https://www.bilibili.com/video/av114396571371929",
    d:"用 TuyaOpen 做 AI 硬件的流程。想看第三方框架怎么在 ESP32 上组织项目可以看。",
    c:["video"], zh:true },

  { t:"【全 748 集】ESP32 零基础全套教程", u:"https://www.bilibili.com/video/av117184642750706",
    d:"体量极大，标题很营销。当资料库按需跳着查还行，从头看完性价比不高。",
    c:["video"], zh:true },

  /* ---------------- 社区 ---------------- */
  { t:"乐鑫官方论坛 esp32.com", u:"https://www.esp32.com/",
    d:"官方支持的问答区。注意站点有机器人验证，脚本直接抓会被挡，浏览器打开正常。",
    c:["community"], a:"需浏览器访问" },

  { t:"Random Nerd Tutorials", u:"https://randomnerdtutorials.com/",
    d:"英文教程站，ESP32 条目极多，每篇都带接线图和完整代码。照着接线能跑通，但原理讲得浅。",
    c:["community"] },

  { t:"agucova/awesome-esp", u:"https://github.com/agucova/awesome-esp",
    d:"ESP8266/32 项目精选清单。找同类项目时先扫一遍，比搜索快。",
    c:["community"], s:2840, a:"2026-12-02" },

  { t:"mcauser/awesome-micropython", u:"https://github.com/mcauser/awesome-micropython",
    d:"MicroPython 库清单。板上跑 Python 时找驱动从这里查。",
    c:["community"], s:1819, a:"2026-12-02" },

  { t:"GitHub · topic:esp32", u:"https://github.com/topics/esp32",
    d:"GitHub 按主题聚合。想找最新冒出来的项目，比按 star 排序更容易发现新东西。",
    c:["community"] },

  { t:"Reddit r/ESP32", u:"https://www.reddit.com/r/ESP32/",
    d:"英文社区，提问响应快。硬件踩坑的帖子质量往往比教程高。",
    c:["community"] },

  { t:"Stack Overflow · esp32 标签", u:"https://stackoverflow.com/questions/tagged/esp32",
    d:"具体报错信息粘进来搜，命中率比通用搜索高。提问前先看已有答案。",
    c:["community"] },

  /* ---------------- 文献与规格 ---------------- */
  { t:"ESP-IDF 编程指南（中文版）", u:"https://docs.espressif.com/projects/esp-idf/zh_CN/v6.1.1/esp32/index.html",
    d:"v6.1.1 官方文档的中文版，与英文版同源，左上角同样可以切目标芯片。术语翻译偶有生硬处，但查 API 比读英文快。",
    c:["paper"], a:"2026-11-16", zh:true },

  { t:"CDP 集中文档平台", u:"https://documentation.espressif.com/",
    d:"乐鑫新建的文档总站。原来的技术文档下载页已挂出「即将关闭、全部流量重定向到 CDP」的通知，以后找规格书从这里进。",
    c:["paper"] },

  { t:"技术文档中心 · 684 份", u:"https://www.espressif.com/en/support/documents/technical-documents",
    d:"按产品筛选下载 datasheet、技术参考手册、硬件设计指南、认证报告。注意两点：页面顶部有迁移提示；PDF 直链在国内网络常连不上，在浏览器里点下载比贴直链稳。",
    c:["paper"] },

  { t:"arXiv: ESP32-CAM 基准测试参考", u:"https://arxiv.org/abs/2505.24081",
    d:"给 ESP32-CAM 建了一套可复现的基准，覆盖图像质量、帧率、推理延迟。想评估这块二十块钱的摄像头模组到底能做到什么，比逐个试快得多。",
    c:["paper"], a:"2025-05-29" },

  { t:"arXiv: 6570 万参数语音模型跑在 ESP32-P4 上", u:"https://arxiv.org/abs/2610.38739",
    d:"把 6570 万参数的流式语音识别模型压到 2 bit 与 4 bit，跑在双核 400MHz、32MB PSRAM 的 P4 上，没有神经加速器。这条说明「ESP32 跑不了大模型」的判断在 P4 上要修正。",
    c:["paper"], a:"2026-10-28" },

  { t:"arXiv: 在 ESP32 上实现 Kyber 后量子密钥封装", u:"https://arxiv.org/abs/2503.10207",
    d:"NIST 后量子标准 Kyber 在 ESP32 上的高效实现，给出了耗时与内存占用。设备要长期在网、又要考虑未来量子攻击的，这里有可落地的数据。",
    c:["paper"], a:"2025-03-13" },

  { t:"IEEE: Using the ESP32 Microcontroller for Data Processing", u:"https://doi.org/10.1109/carpathiancc.2019.8765944",
    d:"2019 年会议论文，被引 467 次。把 ESP32 当数据处理单元而不是纯通信桥来评估，是较早系统测这颗芯片算力的文献。IEEE 需订阅，摘要免费。",
    c:["paper"], a:"2019" },

  { t:"ESP32 智能电能监测系统（期刊论文）", u:"https://doi.org/10.1016/j.prime.2024.100666",
    d:"2024 年论文，被引 176 次。用 ESP32 做电能采集与上报的完整系统设计，采样电路与校准那部分比多数教程细。",
    c:["paper"], a:"2024" },

  { t:"A Faust architecture for the ESP32", u:"https://doi.org/10.5281/zenodo.3898691",
    d:"把 Faust 音频 DSP 语言编译到 ESP32 的架构实现。要做实时音频合成又不想手写 DSP 的，这条路能省掉大量样板代码。",
    c:["paper"], a:"2020" }
];
