/* 由 数据库/make_zh_lit.py 生成，请勿手改。
   文献的中文标题与一句导读。正文 167 万字符有意不翻——
   数据手册 60% 是寄存器表与电气特性，机翻会译错且看不出来；
   要按中文查内容，走 数据库/build_index.py 建的全文索引，不走翻译。
   共 19 条。 */
window.ESP32_ZH_LIT = {
  "A Benchmark Reference for ESP32-CAM Module": { zh_title: "ESP32-CAM 模块的基准测试参考", guide: "把 ESP32-CAM 的各项指标实测了一遍。买模块前想知道它到底能跑多少帧率，看这份数据。" },
  "Streaming Speech Recognition on a Microcontroller: a 65.7M-Parameter Transducer in 2 and 4 Bits on the ESP32-P4": { zh_title: "在单片机上做流式语音识别：ESP32-P4 上的 6570 万参数 Transducer（2 位与 4 位量化）", guide: "把 6570 万参数的语音识别模型压到 2 位和 4 位，在 P4 上做流式识别。想知道「单片机能跑多复杂的语音模型」看这篇。" },
  "Efficient Implementation of CRYSTALS-KYBER Key Encapsulation Mechanism on ESP32": { zh_title: "在 ESP32 上高效实现 CRYSTALS-KYBER 密钥封装", guide: "后量子密码 KYBER 在 ESP32 上的实现与优化。做安全通信又受算力限制时的参考。" },
  "Using the ESP32 Microcontroller for Data Processing": { zh_title: "用 ESP32 做数据处理", guide: "讲在 ESP32 上做数据处理的实践经验与限制。适合判断「这个计算量单片机能扛吗」。" },
  "A smart energy monitoring system using ESP32 microcontroller": { zh_title: "用 ESP32 做的智能电能监测系统", guide: "一个电能监测的完整案例：采样电路、云端、告警。想做能耗类产品时的入门参考。" },
  "A Faust architecture for the ESP32 microcontroller": { zh_title: "面向 ESP32 的 Faust 音频架构", guide: "把 Faust 音频 DSP 语言编译到 ESP32 上的架构。做音频效果器时的工具链参考。" },
  "ESP32 数据手册": { zh_title: "ESP32 数据手册", guide: "经典版的全套电气参数与引脚定义。查电压、电流、绝对最大值、封装尺寸时以它为准。" },
  "ESP32 技术参考手册": { zh_title: "ESP32 技术参考手册", guide: "经典版的外设行为与寄存器。查某个位域怎么配、时序怎么走时看它，几百页，先用检索定位。" },
  "ESP32-S3 数据手册": { zh_title: "ESP32-S3 数据手册", guide: "S3 的规格书。要确认 N16R8 这类丝印对应的 Flash 与 PSRAM 容量，查这里的产品型号表。" },
  "ESP32-S3 技术参考手册": { zh_title: "ESP32-S3 技术参考手册", guide: "S3 的外设与寄存器手册。LCD_CAM、USB OTG、向量指令这些只在 S3 上有的外设都在里面。" },
  "ESP32-C3 数据手册": { zh_title: "ESP32-C3 数据手册", guide: "C3 的规格书。最便宜的 WiFi+BLE 方案，看清楚它没有 DAC、触摸与摄像头接口。" },
  "ESP32-C3 技术参考手册": { zh_title: "ESP32-C3 技术参考手册", guide: "C3 的外设与寄存器手册。RISC-V 单核，外设比 S3 少一半，查不到的东西大概率就是没有。" },
  "ESP32 硬件设计指南": { zh_title: "ESP32 硬件设计指南", guide: "画板子之前必读：电源、去耦、射频布局、strapping 脚怎么接。官方给的设计约束都在这。" },
  "ESP32-S3 硬件设计指南": { zh_title: "ESP32-S3 硬件设计指南", guide: "S3 的硬件设计约束。USB 走线、PSRAM 供电、天线净空这几条与经典版不同。" },
  "ESP32 硬件设计指南（中文）": { zh_title: "ESP32 硬件设计指南（中文）", guide: "上面那份的中文版。术语对照着看，翻译质量按官方水准，个别地方仍建议核对英文原版。" },
  "ESP32-S2 数据手册": { zh_title: "ESP32-S2 数据手册", guide: "S2 的规格书。它带原生 USB OTG 与摄像头接口但没有蓝牙，选型时先看这一条。" },
  "ESP32-C6 数据手册": { zh_title: "ESP32-C6 数据手册", guide: "C6 的规格书。要 WiFi 6 或 Thread/Zigbee 就查这一份。" },
  "ESP32-H2 数据手册": { zh_title: "ESP32-H2 数据手册", guide: "H2 的规格书。注意它没有 WiFi，只有 BLE 与 802.15.4。" },
  "ESP32-P4 数据手册": { zh_title: "ESP32-P4 数据手册", guide: "P4 的规格书。带 MIPI 摄像头与显示接口、以太网 MAC，芯片本身没有无线。" },
};
