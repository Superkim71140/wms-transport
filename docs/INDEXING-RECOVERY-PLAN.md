# แผนแก้ปัญหา Indexing Bottleneck (112 URLs ไม่ถูก Index ใน GSC) — WMS TRANSPORT

> **หลักการสำคัญ:** ห้ามลบ URL ที่เผยแพร่อยู่แล้วหรือกระทบหน้าพื้นที่ที่ติดอันดับหน้า 1 (`สามพราน`, `อ้อมน้อย`, `สมุทรสาคร/มหาชัย`, `บางบอน–เอกชัย`, `หนองแขม–เพชรเกษม 81`, `ชลบุรี`, `ภูเก็ต`, `บางแค`) แต่แก้ที่ **Crawl Depth, Internal Link Graph, Sitemap Hygiene และ Canonical Consolidation**

---

## 1. สาเหตุหลักของ 112 หน้าที่ยังไม่ถูก Index (Root-Cause Audit)

| สถานะใน GSC | จำนวน | สาเหตุจริงที่ตรวจพบในโค้ดเบส |
|---|---:|---|
| **Discovered – currently not indexed** | **91** | 1) หน้า Local Points ทั้ง 75 จุดไม่มีลิงก์เชื่อมกันเองภายในโซน (`LocalPointView.tsx` เชื่อมแค่ Zone Hub + 1–2 corridor) ทำให้แต่ละหน้ามีลิงก์เข้าเพียง 2 ลิงก์<br>2) ลิงก์ทั้งหมดใน `/areas` (`AreasDirectoryView.tsx`) ถูกซ่อนอยู่ใน `<details>` ที่ปิดไว้เป็นค่าเริ่มต้น (ลดสัญญาณความสำคัญบน Mobile-First Indexing)<br>3) Sitemap มี ~190+ URL พร้อมกันบนโดเมนที่ยังมี Authority ระดับกลาง ทำให้ Googlebot จัดคิว Crawl ช้ากับหน้าย่อยที่อยู่ลึก 3 คลิก |
| **Crawled – currently not indexed** | **15** | 1) เนื้อหาซ้ำเชิงโครงสร้างระหว่างหน้าย่อยในจังหวัดเดียวกัน เช่น `/service/[province]/[serviceId]` (54 หน้า) และระหว่าง Zone Hub (`/areas/maha-chai`, `/areas/bang-khae`) กับ District Page (`/areas/samutsakhon/maha-chai`, `/areas/bkk-thonburi/bang-khae`)<br>2) การแย่งอันดับระหว่าง `/pricing/motorcycle-2026` กับ `/pricing/motorcycle-transport` |
| **Not found (404) / Redirect / Alternate canonical** | **6** | URL เก่าก่อนเปลี่ยนโครงสร้าง (เช่น `/areas/om-noi` ซึ่งมี 308 redirect แล้ว และ `/pricing/motorcycle-2026` ที่เพิ่งทำ 308 → `/pricing/motorcycle-transport`) รวมถึง OG URL Leak จาก `layout.tsx` ที่ทำให้หลายหน้าส่ง `og:url = https://wms-transport.com` ซ้ำกัน |

---

## 2. การแก้ไขที่ดำเนินการแล้วในโค้ดรอบนี้ (Deployed Fixes)

1. **เพิ่ม Same-Zone Sibling Mesh บนทุกหน้า Local Point (75 จุด):**
   - แก้ `src/app/(marketing)/areas/[...slug]/page.tsx` และ `src/components/service-area/LocalPointView.tsx` ให้ส่งลิงก์เชื่อมจุดพื้นที่ข้างเคียงในโซนเดียวกันแบบวงกลม (5 ลิงก์ต่อหน้า) → ทุกหน้า Local Point ได้รับลิงก์เข้าภายในโซนเพิ่มขึ้นจาก 2 ลิงก์เป็น **6–7 ลิงก์** ทันที
2. **เปิด `<details open>` ในสารบัญ `/areas` (`AreasDirectoryView.tsx`):**
   - ให้ Googlebot Mobile เห็นลิงก์ทั้ง 75 จุดทันทีใน Initial HTML DOM โดยไม่ต้องคลิกขยาย ลด Crawl Depth ลงเหลือ 2 คลิกจากหน้าแรก (`/ → /areas → /areas/[zone]/[point]`)
3. **Reverse Hub-and-Spoke Upward Linking (`PillarUpwardLinks`):**
   - ส่งลิงก์เชิงบริบท (หมุนเวียน Anchor Text อย่างเป็นธรรมชาติ) จาก 75 Local Points, 7 Zone Hubs, บทความ และคู่มือ ขึ้นไปยัง 4 Pillar Money Pages (`/`, `/pricing/moving`, `/pricing/motorcycle-transport`, `/pricing/freight`)
4. **ปิด Cannibalization & OG URL Leak:**
   - 308 Redirect `/pricing/motorcycle-2026` → `/pricing/motorcycle-transport` + นำออกจาก `sitemap.ts`, `Footer.tsx`, และ `serviceAreaContent.ts`
   - ปรับ Title/H1 ของ Zone Hub `maha-chai` และ `bang-khae` เป็น "สารบัญโซน" พร้อมลิงก์ตรงไปหน้า District หลัก เพื่อหยุดการแย่งคลิกกันเอง
   - ลบ `openGraph.url` ออกจาก `src/app/layout.tsx` และย้ายทุกหน้าย่อยมาใช้ `buildPageMetadata()`
   - กัน `/seo-monitor` ใน `src/app/robots.ts` และเปิดสิทธิ์ AI Search Bots (`OAI-SearchBot`, `PerplexityBot`, `Google-Extended`, `GPTBot`, `ClaudeBot`, `Claude-SearchBot`)

---

## 3. แผนตรวจและกด Request Indexing ใน GSC หลัง Deploy (ลำดับความสำคัญ)

### รอบที่ 1 — ทันทีหลัง Deploy (วันแรก, ไม่เกิน 10 URLs/วัน)
1. กด **Resubmit Sitemap** `https://wms-transport.com/sitemap.xml` ใน Google Search Console
2. กด **URL Inspection → Test Live URL → Request Indexing** เฉพาะหน้าเงินหลัก (Tier 1):
   - `https://wms-transport.com/`
   - `https://wms-transport.com/pricing/moving`
   - `https://wms-transport.com/pricing/motorcycle-transport`
   - `https://wms-transport.com/pricing/freight`
   - `https://wms-transport.com/areas`
   - `https://wms-transport.com/service/phuket`
   - `https://wms-transport.com/route/phuket/bangkok`
   - `https://wms-transport.com/areas/maha-chai`
   - `https://wms-transport.com/areas/bang-khae`

### รอบที่ 2 — วันที่ 2–5 หลัง Deploy (Zone Hubs + High-Value Local Points)
3. Inspect 7 Zone Hubs (`/areas/krathumbaen-omnoi`, `/areas/rama2-bangkradi`, `/areas/bangbon-ekachai`, `/areas/nongkhaem-phetkasem81`, `/areas/phutthamonthon-sai-1-4`) เพื่อให้ Googlebot ไต่ผ่านลิงก์ `<details open>` และ Same-Zone Sibling Mesh เข้าไปเก็บ 75 Local Points เองตามธรรมชาติ
4. ตรวจ 5 URL ที่ขึ้น **Not Found (404)** ใน GSC Pages Report:
   - หากเป็น URL เก่าที่เคยมีคนเข้าหรือมี Backlink ให้เพิ่ม **308 Permanent Redirect** ใน `next.config.ts` ไปยังหน้าพื้นที่ใกล้เคียงที่สุด
   - หากเป็น URL ขยะ/ไม่เคยมีจริง ให้ปล่อยเป็น 404 เพื่อให้ Google ถอดออกจากรายงานเอง

### รอบที่ 3 — ติดตามผลที่ 14 วัน และ 28 วัน
5. ตรวจอัตรา **Crawled – currently not indexed** หากกลุ่ม `/service/[province]/[serviceId]` (จังหวัดรองที่ยังไม่มีเคสงานจริง) ยังไม่ถูก Index เกิน 30 วัน ให้พิจารณาเติมเคสงาน/ตารางเส้นทางเฉพาะจังหวัด หรือคงเฉพาะจังหวัดที่มีศักยภาพจริงไว้ใน Sitemap Priority สูง (ห้ามลบโดยไม่เช็กคลิกใน GSC ก่อน)
