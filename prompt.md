นี่คือ prompt แบบ full‑stack สำหรับให้ Claude/LLM สร้างระบบ Value Proposition Canvas ของบริการในคลินิก เก็บใน SQLite, แก้ไขผ่านเว็บ, ใช้ธีมจาก `theme.md` และ deploy บน GitHub (frontend ที่ GitHub Pages + backend แยก) [interaction-design](https://www.interaction-design.org/literature/topics/value-proposition-canvas)

***

## Prompt รวม (ให้ก็อปไปใช้ได้เลย)

> คุณคือ full‑stack engineer ระดับ senior + product designer  
> สร้าง web app สำหรับบริหาร **Value Proposition Canvas** ของบริการต่างๆ ในคลินิกแพทย์/คลินิกความงาม โดยมี requirement ต่อไปนี้:
>
> ### 1. Business goal
> - ใช้ทบทวนและออกแบบ Value Proposition Canvas ของแต่ละบริการในคลินิก (เช่น Botox, Filler, ร้อยไหม, Treatment ผิว ฯลฯ) ให้ชัดเจน เข้าใจง่าย  
> - ใช้สื่อสารกับทีม / front / marketing และอธิบายให้ลูกค้าเข้าใจ “คุณค่าที่ได้รับ” แบบย่อยง่าย  
> - ต้องแก้ไข/เพิ่ม/ลบบริการ และเนื้อหาใน Canvas ได้ผ่านเว็บ แล้วเก็บข้อมูลลง **SQLite** (local db ฝั่ง backend)
>
> ### 2. Domain model: Value Proposition Canvas
> ใช้โครง Value Proposition Canvas ตามมาตรฐาน Strategyzer: [strategyzer](https://www.strategyzer.com/library/the-value-proposition-canvas)
> - ด้าน Customer Profile (ลูกค้าเป้าหมาย)
>   - customer_segment_name
>   - customer_jobs: งาน / งานหลักที่ลูกค้าต้องการทำให้สำเร็จ (jobs‑to‑be‑done functional, emotional, social) [digitalleadership](https://digitalleadership.com/unite-articles/value-proposition-canvas/)
>   - pains: ความกลัว ความเสี่ยง ความไม่สบายใจ หรือ pain points ปัจจุบัน [kaizenko](https://www.kaizenko.com/value-proposition-canvas-essential-guide-for-product-market-fit/)
>   - gains: สิ่งดีๆ / ผลลัพธ์ / ประโยชน์ที่ลูกค้าคาดหวังและอยากได้ [vaughanbroderick](https://vaughanbroderick.com/value-proposition-canvas-customer-centric-innovation/)
> - ด้าน Value Map (ข้อเสนอคุณค่า/บริการ)
>   - products_services: รายละเอียดบริการ/แพ็กเกจ/องค์ประกอบหลักของบริการนั้น [vaughanbroderick](https://vaughanbroderick.com/value-proposition-canvas-customer-centric-innovation/)
>   - pain_relievers: วิธีที่บริการช่วยลด/แก้ pains ของลูกค้า [digitalleadership](https://digitalleadership.com/unite-articles/value-proposition-canvas/)
>   - gain_creators: วิธีที่บริการช่วยสร้าง gains ให้ลูกค้า (ผลลัพธ์, ความมั่นใจ, สะดวก, ประหยัดเวลา ฯลฯ) [kaizenko](https://www.kaizenko.com/value-proposition-canvas-essential-guide-for-product-market-fit/)
>
> เพิ่ม field เพิ่มเติมเพื่อใช้ภายในคลินิก:
> - service_id (PK)
> - service_name (เช่น “Botox ลดกราม”, “Filler ปากธรรมชาติ”)
> - service_category (เช่น botox, filler, thread, skincare)
> - service_status (active/inactive)
> - target_segment_short (เช่น “ผู้หญิงวัยทำงาน 25–40 ปี ที่กังวลเรื่องกรามใหญ่”)
> - last_reviewed_at (timestamp)
> - notes_internal (โน้ตภายในทีม)
>
> ### 3. Database (SQLite)
> - ใช้ SQLite เป็น local DB  
> - โครงสร้าง database แนะนำ:
>   - ตาราง `services`
>     - id (PK autoincrement)
>     - name TEXT
>     - category TEXT
>     - status TEXT
>     - target_segment_short TEXT
>     - last_reviewed_at TEXT (ISO string)
>   - ตาราง `value_canvas`
>     - id (PK)
>     - service_id (FK -> services.id)
>     - customer_segment_name TEXT
>     - customer_jobs TEXT
>     - pains TEXT
>     - gains TEXT
>     - products_services TEXT
>     - pain_relievers TEXT
>     - gain_creators TEXT
>     - notes_internal TEXT
> - เก็บ field แบบ long‑form เป็น TEXT ธรรมดา (หรือ JSON TEXT ได้ ถ้าช่วยให้ใช้ SQLite JSON functions ได้) [sqlite](https://sqlite.org/json1.html)
> - เขียน SQL migration / seed script ตัวอย่าง เพื่อ:
>   - สร้าง schema
>   - seed ตัวอย่าง 2–3 บริการ เช่น Botox ลดริ้วรอย, Filler ปาก, Treatment หน้าใส
>
> ### 4. Backend
> - Stack: Node.js + Express (หรือ Fastify) + sqlite3 (หรือ better‑sqlite3)  
> - REST API (หรือ GraphQL ถ้าคุณเห็นว่าเหมาะกว่า) สำหรับ:
>   - GET /services
>   - GET /services/:id
>   - POST /services
>   - PUT /services/:id
>   - DELETE /services/:id
>   - GET /services/:id/canvas
>   - PUT /services/:id/canvas (update full canvas)
> - Validation ฝั่ง backend แบบง่าย ๆ (เช่น เช็ค required field, length ไม่เกินกำหนด)
> - แยก layer ชัดเจน:
>   - db / repository
>   - service layer (business logic)
>   - routes / controllers
> - ใส่ตัวอย่าง unit test หรือ integration test เบื้องต้น (เช่น supertest) อย่างน้อย 1–2 เคส
>
> ### 5. Frontend
> - ขอ frontend แบบ SPA (React + Vite หรือ Next.js (static export ได้))  
> - Flow การใช้งาน:
>   1. หน้า list บริการทั้งหมดในคลินิก (services list)
>      - table / cards แสดง: service_name, category, target_segment_short, last_reviewed_at, status
>      - ปุ่ม “ดู/แก้ไข Value Proposition” แต่ละบริการ
>      - ปุ่ม “เพิ่มบริการใหม่”
>   2. หน้า/แผงแก้ไข Value Proposition Canvas ของบริการนั้น
>      - แบ่ง layout เป็นสองฝั่งเหมือน canvas จริง:
>        - ฝั่งขวา: Customer Profile (jobs, pains, gains)
>        - ฝั่งซ้าย: Value Map (products/services, pain relievers, gain creators) [interaction-design](https://www.interaction-design.org/literature/topics/value-proposition-canvas)
>      - ใช้ form แบบ textarea หลายช่อง, อาจแบ่ง bullet list (เช่นแต่ละบรรทัด = bullet)
>      - มี section “สรุปสั้น ๆ สำหรับใช้คุยกับลูกค้า” ที่สังเคราะห์จาก Canvas ทั้งหมด เป็น 3–5 bullets
>   3. ฟีเจอร์คุณภาพชีวิต:
>      - auto‑save หรือปุ่ม Save ชัดเจน พร้อมแจ้งสถานะ “Saved / Unsaved”
>      - แสดง last_reviewed_at อัตโนมัติเมื่อ save
>      - ปุ่ม “duplicate จากบริการอื่น” เพื่อ copy canvas จาก service id ที่เลือกมาแก้ต่อ
>
> ### 6. Theme และ UI
> - ใน root folder จะมีไฟล์ `theme.md` ซึ่งบรรยาย design system / theme (สี, spacing, typography, ปุ่ม ฯลฯ) ให้คุณ:
>   - อ่านและ extract token ต่างๆ เช่น primary color, font family, border radius, shadow style ฯลฯ
>   - map เข้ากับ CSS variables / Tailwind config (ถ้าใช้ Tailwind)
> - ให้คุณ:
>   - สร้าง design tokens (เช่น `:root { --color-bg: ... }` หรือ tailwind.config.js) จาก theme.md
>   - ใช้ธีมนี้ทั้งแอปให้ดูคงเส้นคงวา  
> - โทนโดยรวม: แบบ web app ที่สงบ, พรีเมียม, คล้าย dashboard สำหรับแพทย์/consultant
> - Responsive: mobile‑first แต่ต้องใช้งานบน desktop/tablet สะดวก
>
> ### 7. UX สำหรับการสื่อสารกับลูกค้า
> - เพิ่ม view mode แบบ “presentation”:
>   - แสดง Value Proposition Canvas ของบริการนั้นใน layout ที่อ่านง่าย ไม่มีช่อง input
>   - เหมาะสำหรับเปิดคุยให้ลูกค้าดู (ใช้บน iPad หรือจอใหญ่)
>   - highlight:
>     - jobs/pains/gains ฝั่งลูกค้า
>     - pain relievers / gain creators ฝั่งคลินิก
> - ทำปุ่ม toggle “Edit / Presentation” ในหน้าเดียวกัน
>
> ### 8. โครงโปรเจกต์และโค้ดที่ต้องการ
> - แยกเป็นโฟลเดอร์ชัดเจน:
>   - `/backend` (Node + Express + SQLite)
>   - `/frontend` (React/Next/Vite)
>   - `/db` (schema.sql, seed.sql หรือ migration)
>   - `theme.md`
> - เขียนโค้ดตัวอย่าง **ครบ**:
>   - ไฟล์ entry ของ backend (เช่น `backend/src/index.ts` หรือ `server.js`)
>   - config การเชื่อม SQLite + ฟังก์ชันสร้างตาราง / migrate
>   - route handler หลัก (GET/POST/PUT/DELETE ตามข้างบน)
>   - component หลักของ frontend:
>     - ServicesList
>     - ServiceCanvasEditor
>     - ServiceCanvasPresentation
>   - การเชื่อม API (fetch/axios) พร้อม error handling เบื้องต้น
>
> ### 9. แผน deploy ไป GitHub
> ออกแบบโครง repo และ step สำหรับ deploy ดังนี้:
> - โครงสร้าง repo:
>   - root: README.md, theme.md
>   - /frontend: โค้ด SPA, สามารถ build เป็น static files (dist) ได้
>   - /backend: API server + SQLite DB (รันบนที่อื่น เช่น Render/Fly.io/Railway/Hetzner)
>   - /db: schema + seed
> - การ deploy:
>   1. Frontend:
>      - แนะนำวิธี setup GitHub Pages (branch `gh-pages` หรือผ่าน GitHub Actions) สำหรับโฟลเดอร์ `/frontend` [youtube](https://www.youtube.com/watch?v=vF38a8VqVG8)
>      - config base path ให้ถูก (เช่น `/clinic-vpc/`)
>   2. Backend:
>      - อธิบายวิธี deploy backend + SQLite บน provider ฟรี/ราคาถูก (เช่น Render, Railway ฯลฯ) เพราะ GitHub Pages รันแต่ static ไม่รองรับ server‑side code [stackoverflow](https://stackoverflow.com/questions/52969697/deploying-react-app-on-github-pages-front-and-backend-in-the-same-repository)
>      - ชี้จุดที่ต้องตั้งค่า environment variable เช่น `DATABASE_URL` (ถ้า provider ใช้ไฟล์ SQLite) หรือ path ของไฟล์ `.db`
>   3. ตั้งค่า CORS ระหว่าง frontend (GitHub Pages) กับ backend (เช่น api.myclinic-vpc.com)
> - ต้องให้ README.md มี section:
>   - การติดตั้งและรัน dev (ทั้ง frontend/backed)
>   - การ migrate / seed SQLite
>   - การ deploy step‑by‑step ไป GitHub Pages + provider backend
>
> ### 10. สไตล์โค้ดและคุณภาพ
> - ใช้ TypeScript ทั้ง backend และ frontend ถ้าเป็นไปได้
> - เขียนโค้ดให้อ่านง่าย, แยกฟังก์ชัน, มี type ชัดเจน
> - ใส่ comment สั้น ๆ เฉพาะจุดสำคัญ (ไม่ต้องใส่ยาวเกิน)
> - ให้ output เป็น:
>   - โครงไฟล์ + code snippets แบบครบ runnable
>   - พร้อม README ที่สรุปโครงสร้างโปรเจกต์ และวิธีรัน/วิธี deploy
>
> เป้าหมาย: ให้ developer คนอื่นสามารถ clone repo, รัน dev, ปรับ theme จาก `theme.md` และ deploy ตาม README ได้โดยไม่ต้องถามอะไรเพิ่ม

***
