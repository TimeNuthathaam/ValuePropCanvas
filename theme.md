## Theme หลัก (Claude-style)

- พื้นหลัง: เทาเข้มเกือบดำ `#0b0c10`–`#0d0d0d` [colorswall](https://colorswall.com/palette/557706)
- พื้นที่แชตกลาง: เทาเข้มโทนกลาง `#111217`–`#141413` [getclaudeskills](https://www.getclaudeskills.com/skills/skill_1761300962935_uo8iz1g)
- ข้อความ: ขาวครีม `#fefefe` / `#faf9f5` (ไม่ขาวจัด) [colorswall](https://colorswall.com/palette/557637)
- สีไฮไลต์/ปุ่มหลัก: ส้มอมอิฐ `#d97757` (accent หลักของ Anthropic) [mcpservers](https://mcpservers.org/claude-skills/anthropic/brand-guidelines)
- Accent รอง (ถ้าอยากใช้เพิ่ม): ฟ้า `#6a9bcc`, เขียว `#788c5d` [getclaudeskills](https://www.getclaudeskills.com/skills/skill_1761300962935_uo8iz1g)
- ขอบ/เส้นแบ่ง: เส้นบาง `1px` สีเทาอ่อนโปร่งใส เช่น `rgba(148, 163, 184, 0.25)`  
- ระยะห่าง: padding ใหญ่, ใช้ `border-radius: 9999px` กับปุ่ม, card มุมโค้ง 16–24px  
- ฟอนต์: `system-ui, -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif` (Claude จริงใช้ซิสเต็มซานเซอริฟนุ่มๆ คลีน) [linkedin](https://www.linkedin.com/posts/stamatiskavidopoulos_vibecoding-uidesign-webdevelopment-activity-7312119313925050369-_6d_)

## ตัวอย่าง CSS themepage (โครงหน้าแชต)

ให้ dev เอาไปวางเป็น base stylesheet แล้วค่อยปรับ component ตามจริง:

```css
:root {
  --bg-body: #0b0c10;
  --bg-shell: #111217;
  --bg-message-user: #1b1f2a;
  --bg-message-ai: #141413;
  --bg-input: #0d0f14;
  --border-subtle: rgba(148, 163, 184, 0.25);
  --text-main: #fefefe;
  --text-muted: #9ca3af;
  --accent: #d97757;      /* primary accent */
  --accent-soft: rgba(217, 119, 87, 0.18);
  --radius-lg: 18px;
  --radius-full: 9999px;
  --shadow-soft: 0 22px 45px rgba(0, 0, 0, 0.55);
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  background: radial-gradient(circle at top, #111217 0, #05060a 55%) fixed;
  color: var(--text-main);
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif;
}

/* layout หลัก */
.app-shell {
  display: grid;
  grid-template-columns: 280px minmax(0, 1fr);
  min-height: 100vh;
}

/* sidebar ซ้าย */
.sidebar {
  border-right: 1px solid var(--border-subtle);
  background: linear-gradient(to bottom, #0d0f14, #05060a);
  padding: 16px 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.sidebar-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 6px 12px;
}

.sidebar-logo {
  width: 26px;
  height: 26px;
  border-radius: 8px;
  background: radial-gradient(circle at 30% 0, #fefefe 0, #d97757 40%, #111217 100%);
}

.sidebar-title {
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.04em;
}

/* ปุ่ม New chat */
.sidebar-new-chat {
  padding: 9px 12px;
  border-radius: var(--radius-full);
  border: 1px solid rgba(249, 115, 22, 0.6);
  background: radial-gradient(circle at 0 0, var(--accent-soft), transparent 56%);
  color: var(--text-main);
  font-size: 13px;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  transition: background 150ms ease, border-color 150ms ease, transform 120ms ease;
}

.sidebar-new-chat:hover {
  border-color: var(--accent);
  background: radial-gradient(circle at 10% 0, rgba(217, 119, 87, 0.26), transparent 60%);
  transform: translateY(-1px);
}

/* main chat area */
.chat-shell {
  display: flex;
  flex-direction: column;
  background: var(--bg-shell);
}

/* header ด้านบน */
.chat-header {
  height: 52px;
  padding: 10px 22px;
  border-bottom: 1px solid var(--border-subtle);
  display: flex;
  align-items: center;
  justify-content: space-between;
  backdrop-filter: blur(12px);
  background: linear-gradient(to bottom, rgba(11, 12, 16, 0.8), rgba(11, 12, 16, 0.4));
  position: sticky;
  top: 0;
  z-index: 10;
}

/* ส่วนข้อความแชต */
.chat-main {
  flex: 1;
  padding: 26px 30px 18px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.message {
  max-width: 760px;
  width: 100%;
  margin-inline: auto;
  padding: 14px 16px 12px;
  border-radius: var(--radius-lg);
  border: 1px solid rgba(31, 41, 55, 0.85);
  background: radial-gradient(circle at top left, rgba(156, 163, 175, 0.22), transparent 58%);
  box-shadow: 0 18px 45px rgba(0, 0, 0, 0.55);
  font-size: 14px;
  line-height: 1.6;
}

/* user / ai แยกโทนเล็กน้อย */
.message--user {
  background: linear-gradient(135deg, #111827, #020617);
  border-color: rgba(55, 65, 81, 0.9);
}

.message--ai {
  background: radial-gradient(circle at 0 0, rgba(217, 119, 87, 0.22), #050a10 70%);
  border-color: rgba(75, 85, 99, 0.9);
}

/* input ด้านล่าง */
.chat-input-bar {
  padding: 14px 22px 18px;
  border-top: 1px solid var(--border-subtle);
  background: linear-gradient(to top, #05060a, rgba(5, 6, 10, 0.4));
}

.chat-input {
  max-width: 760px;
  margin-inline: auto;
  display: flex;
  align-items: flex-end;
  gap: 10px;
  padding: 10px 10px 10px 14px;
  border-radius: 20px;
  background: var(--bg-input);
  border: 1px solid rgba(55, 65, 81, 0.9);
}

.chat-input textarea {
  flex: 1;
  border: none;
  outline: none;
  resize: none;
  background: transparent;
  color: var(--text-main);
  font-size: 14px;
  line-height: 1.5;
}

.chat-input button {
  border: none;
  border-radius: 9999px;
  width: 32px;
  height: 32px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--accent), #f97316);
  color: #0b0c10;
  cursor: pointer;
  font-size: 15px;
  box-shadow: 0 12px 28px rgba(248, 113, 22, 0.45);
  transition: transform 120ms ease, box-shadow 120ms ease, filter 120ms ease;
}

.chat-input button:hover {
  transform: translateY(-1px);
  filter: brightness(1.04);
  box-shadow: 0 16px 35px rgba(248, 113, 22, 0.6);
}

/* scrollbar minimal */
.chat-main::-webkit-scrollbar {
  width: 6px;
}
.chat-main::-webkit-scrollbar-track {
  background: transparent;
}
.chat-main::-webkit-scrollbar-thumb {
  background: rgba(148, 163, 184, 0.35);
  border-radius: 999px;
}

/* responsive */
@media (max-width: 900px) {
  .app-shell {
    grid-template-columns: 1fr;
  }
  .sidebar {
    display: none;
  }
  .chat-main,
  .chat-input {
    padding-inline: 14px;
  }
}
```
