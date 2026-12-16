# Greetingz v1.6.0

- 新增生日卡版（/birthday）：6 款封面、4 首生日音樂、彩紙飄落效果、三角彩旗／彩紙封面裝飾、可選歲數徽章、生日範例內頁。
- 新增英文版（/en/、/en/birthday），頁頂可切換中文／English。
- 架構：共用引擎 js/app.js；文字全部喺 js/i18n.js；介面 HTML 喺 js/shell.js；CSS 喺 css/app.css。
  加新節日：喺 app.js 加封面 + OCCASIONS 一項，i18n.js 每種語言加一段，再整一個頁面（照 birthday.html）。
- 長英文句子按字斷行（之前係逐個字母）。
- 新 og-birthday.jpg 分享預覽圖。
