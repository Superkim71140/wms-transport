# คู่มือเลือกใช้ SEO / AEO / GEO Skills และ MCP Servers — WMS TRANSPORT

ไฟล์นี้สรุปเครื่องมือทั้งหมดที่ติดตั้งไว้ในโปรเจกต์ (`.claude/skills/` และ `.mcp.json`) เพื่อให้ง่ายต่อการเลือกใช้ซ้ำในครั้งถัดไป โดยไม่กระทบโค้ดหลัก (`npm run build` / `tsc` / `lint` ผ่าน 100%)

---

## 1. MCP Servers (`.mcp.json`)

| MCP Server | ใช้เครื่องมืออะไร | เมื่อไหร่ควรเรียกใช้ | ตัวอย่าง Prompt / คำสั่ง |
|---|---|---|---|
| **`gsc`** (`Suganthans-GSC-MCP`) | Google Search Console API (36 tools: Quick Wins, Cannibalization, CTR, Content Decay, AI Overviews) | เมื่อต้องการดึงข้อมูลจริงจาก GSC เช่น คีย์เวิร์ดอันดับ 4–20, หน้าแย่งอันดับกัน, หรือตรวจ Index | `"ใช้ gsc MCP ดึงคีย์เวิร์ดอันดับ 4-20 ในรอบ 90 วันของ sc-domain:wms-transport.com พร้อมหน้าแย่งอันดับ (cannibalization)"` |
| **`gsc-backup`** (`AminForou/mcp-gsc`) | Google Search Console MCP สำรอง (`uvx mcp-search-console`) | ใช้สำรองเมื่อ `gsc` ตัวหลักขัดข้อง หรือต้องการดึง Search Analytics ดิบแบบเร็ว | `"ใช้ gsc-backup MCP ดึง top queries ของหน้า /pricing/moving รอบ 90 วัน"` |
| **`geo-optimizer`** (`geo-mcp`) | GEO Audit & AI Visibility Engine (`uvx geo-optimizer-skill[mcp]`) | เมื่อต้องการสแกนคะแนน GEO, เช็ก AI Crawlers (`robots.txt`), ตรวจ `llms.txt` และ Schema อัตโนมัติ | `"ใช้ geo-optimizer MCP รัน geo audit บน https://wms-transport.com และตรวจ llms.txt"` |

> **วิธีต่อ GSC Credentials แบบปลอดภัย:** ใส่ `GSC_KEY_FILE_PATH` (หรือ `GSC_SERVICE_ACCOUNT_EMAIL` + `GSC_PRIVATE_KEY`) ใน `.env.local` เท่านั้น (ห้ามใส่ใน `.mcp.json`) ตัว Launcher `scripts/run-gsc-mcp.mjs` จะอ่านให้อัตโนมัติตอนรัน

---

## 2. Open SEO Skills (`.claude/skills/open-seo/`)

| Skill | พาธ | เมื่อไหร่ควรเรียกใช้ | ตัวอย่าง Prompt |
|---|---|---|---|
| **`seo-audit`** | `.claude/skills/open-seo/seo-audit/SKILL.md` | เมื่อต้องการตรวจ Technical + On-page SEO ครบชุดของหน้าใหม่หรือทั้งเว็บ | `"ใช้ skill open-seo/seo-audit ตรวจหน้า /pricing/moving และ /pricing/motorcycle-transport"` |
| **`keyword-research`** | `.claude/skills/open-seo/keyword-research/SKILL.md` | เมื่อต้องการแตกชุดคีย์เวิร์ดใหม่และจัดกลุ่ม Search Intent ก่อนสร้างหน้า | `"ใช้ skill open-seo/keyword-research หาคีย์เวิร์ดกลุ่ม ส่งมอเตอร์ไซค์ต่างจังหวัด และจัด cluster"` |
| **`rank-tracking`** | `.claude/skills/open-seo/rank-tracking/SKILL.md` | เมื่อต้องการติดตามความเคลื่อนไหวของอันดับคีย์เวิร์ดเป้าหมายรายสัปดาห์ | `"ใช้ skill open-seo/rank-tracking สรุปการเปลี่ยนแปลงอันดับของ 20 คีย์เวิร์ดหลักสัปดาห์นี้"` |
| **`competitor-gap`** | `.claude/skills/open-seo/competitor-gap/SKILL.md` | เมื่อต้องการเทียบช่องว่างคีย์เวิร์ดและเนื้อหากับคู่แข่งรถรับจ้างเจ้าใหญ่ | `"ใช้ skill open-seo/competitor-gap วิเคราะห์ช่องว่างเนื้อหาระหว่าง wms-transport.com กับคู่แข่งหน้า 1"` |
| **`backlink-check`** | `.claude/skills/open-seo/backlink-check/SKILL.md` | เมื่อต้องการวิเคราะห์โปรไฟล์ลิงก์ย้อนกลับและหาแหล่ง Local Citation / Backlink | `"ใช้ skill open-seo/backlink-check วางแผนสร้าง Local Citations สำหรับโซนฝั่งธนฯ และสมุทรสาคร"` |
| **`ai-visibility`** | `.claude/skills/open-seo/ai-visibility/SKILL.md` | เมื่อต้องการเช็กการถูกอ้างอิงของแบรนด์ WMS TRANSPORT ใน ChatGPT / Perplexity / Google AI | `"ใช้ skill open-seo/ai-visibility ประเมินโอกาสที่ AI Search จะอ้างอิงหน้า /pricing/freight"` |
| **`content-brief`** | `.claude/skills/open-seo/content-brief/SKILL.md` | เมื่อต้องการสร้างโครงร่างบทความหรือหน้า Pillar (H1-H3, FAQ, Direct Answer) ก่อนเขียนจริง | `"ใช้ skill open-seo/content-brief สร้างบรีฟอัปเกรดหน้า /pricing/motorcycle-transport"` |
| **`seo-vs-ads`** | `.claude/skills/open-seo/seo-vs-ads/SKILL.md` | เมื่อต้องการเทียบความคุ้มค่าและจัดสรรงบระหว่าง SEO กับ Google Ads ต่อคำค้น | `"ใช้ skill open-seo/seo-vs-ads แยกคำไหนควรดัน SEO และคำไหนควรยิง Google Ads"` |

---

## 3. GEO Optimizer & AEO/GEO Core (`.claude/skills/geo-optimizer/` & `seo-geo-aeo/`)

| Skill | พาธ | เมื่อไหร่ควรเรียกใช้ | ตัวอย่าง Prompt |
|---|---|---|---|
| **`geo-optimizer`** | `.claude/skills/geo-optimizer/SKILL.md` | เมื่อต้องการตรวจความพร้อม Generative Engine (AI Bots, `llms.txt`, JSON-LD, Princeton GEO methods) | `"ใช้ skill geo-optimizer ตรวจ robots.ts, llms.txt และความพร้อมสำหรับ AI Search ของทั้งเว็บ"` |
| **`seo-geo-aeo`** | `.claude/skills/seo-geo-aeo/SKILL.md` | เมื่อต้องการกรอบรวม SEO + AEO + GEO เพื่อปรับแต่ง Direct Answer, Entity, และ FAQ ในหน้าเดียว | `"ใช้ skill seo-geo-aeo ปรับแต่ง Direct Answer block และตารางเปรียบเทียบในหน้า / และ /pricing/*"` |

---

## 4. GEO-SEO Claude Suite (`.claude/skills/geo-seo/`)

| Skill | พาธ | เมื่อไหร่ควรเรียกใช้ | ตัวอย่าง Prompt |
|---|---|---|---|
| **`geo` (Orchestrator)** | `.claude/skills/geo-seo/SKILL.md` | เมื่อต้องการรันแผนวิเคราะห์ GEO แบบครบวงจรหลายมิติพร้อมกัน | `"ใช้ skill geo-seo ทำ GEO audit ภาพรวมทั้งโดเมน wms-transport.com"` |
| **`geo-audit`** | `.claude/skills/geo-seo/skills/geo-audit/SKILL.md` | เมื่อต้องการตรวจคะแนน GEO ระดับหน้าเว็บพร้อมรายการแก้ไขเรียงตามลำดับความสำคัญ | `"ใช้ skill geo-audit ตรวจหน้า /pricing/moving"` |
| **`geo-citability`** | `.claude/skills/geo-seo/skills/geo-citability/SKILL.md` | เมื่อต้องการปรับข้อความให้สั้น ชัด มีตัวเลข/เงื่อนไขจริง เพื่อให้ AI ดึงไปอ้างอิงได้ง่าย | `"ใช้ skill geo-citability ปรับย่อหน้าแรกและตารางราคาหน้า /pricing/freight ให้ AI อ้างอิงง่ายขึ้น"` |
| **`geo-crawlers`** | `.claude/skills/geo-seo/skills/geo-crawlers/SKILL.md` | เมื่อต้องการตรวจสอบกฎ AI Crawler ใน `robots.ts` (`OAI-SearchBot`, `PerplexityBot`, `ClaudeBot`) | `"ใช้ skill geo-crawlers ตรวจ src/app/robots.ts ว่าเปิดรับ AI Search Bots ถูกต้องหรือไม่"` |
| **`geo-llmstxt`** | `.claude/skills/geo-seo/skills/geo-llmstxt/SKILL.md` | เมื่อต้องการสร้างหรืออัปเดต `public/llms.txt` และ `public/llms-full.txt` ให้สอดคล้องกับหน้าจริง | `"ใช้ skill geo-llmstxt อัปเดต public/llms.txt และ public/llms-full.txt ให้ตรงกับราคาและพื้นที่จริง"` |
| **`geo-schema`** | `.claude/skills/geo-seo/skills/geo-schema/SKILL.md` | เมื่อต้องการตรวจและรวมศูนย์ JSON-LD Entity Graph (`Organization`, `MovingCompany`, `Service`, `FAQPage`) | `"ใช้ skill geo-schema ตรวจความซ้ำซ้อนของ @id และ MovingCompany schema ทั้งโปรเจกต์"` |
| **`geo-content`** | `.claude/skills/geo-seo/skills/geo-content/SKILL.md` | เมื่อต้องการปรับโครงสร้างเนื้อหา E-E-A-T, สัญญาณความน่าเชื่อถือ และหลักฐานงานจริง | `"ใช้ skill geo-content ปรับปรุงหลักฐานงานจริงและ E-E-A-T ในหน้า /areas และ /portfolio"` |
| **`geo-technical`** | `.claude/skills/geo-seo/skills/geo-technical/SKILL.md` | เมื่อต้องการตรวจ Technical GEO เช่น SSR HTML, Canonical, Metadata, และ Sitemap hygiene | `"ใช้ skill geo-technical ตรวจ canonical, OG URL และ sitemap.ts"` |
| **`geo-brand-mentions`** | `.claude/skills/geo-seo/skills/geo-brand-mentions/SKILL.md` | เมื่อต้องการวางแผนสร้างการกล่าวถึงแบรนด์ (Brand Entities) บนแพลตฟอร์มภายนอก | `"ใช้ skill geo-brand-mentions วางแผนสร้าง Entity mentions ของ WMS TRANSPORT บน Facebook/Pantip/GBP"` |
| **`geo-platform-optimizer`** | `.claude/skills/geo-seo/skills/geo-platform-optimizer/SKILL.md` | เมื่อต้องการปรับแต่งเฉพาะเจาะจงสำหรับ Google AI Overviews, ChatGPT Search หรือ Perplexity | `"ใช้ skill geo-platform-optimizer ปรับหน้า /pricing/motorcycle-transport ให้ติด Google AI Overview"` |
| **`geo-compare`** | `.claude/skills/geo-seo/skills/geo-compare/SKILL.md` | เมื่อต้องการสร้างหรืออัปเกรดหน้าเปรียบเทียบ (`/compare/*`) ให้ตอบคำถามผู้ซื้อได้เด็ดขาด | `"ใช้ skill geo-compare อัปเกรดหน้า /compare/pickup-vs-box-truck"` |
| **`geo-report` / `geo-report-pdf`** | `.claude/skills/geo-seo/skills/geo-report/SKILL.md` | เมื่อต้องการสรุปรายงานผล GEO สำหรับผู้บริหารหรือเก็บเป็น Baseline รายเดือน | `"ใช้ skill geo-report สรุปรายงาน GEO ประจำเดือนของ WMS TRANSPORT"` |
| **`geo-proposal` / `geo-prospect` / `geo-update`** | `.claude/skills/geo-seo/skills/geo-update/SKILL.md` | ใช้สำหรับทำแผนปรับปรุงรอบถัดไปหรือเทียบความคืบหน้าหลังอัปเดต | `"ใช้ skill geo-update เช็กสิ่งที่ต้องปรับปรุงต่อหลังปล่อย Phase 2"` |

---

## 5. GSC MCP Workflow Skills (`.claude/skills/gsc-mcp/`)

| Skill | พาธ | เมื่อไหร่ควรเรียกใช้ | ตัวอย่าง Prompt |
|---|---|---|---|
| **`cannibalization-check`** | `.claude/skills/gsc-mcp/cannibalization-check/SKILL.md` | เมื่อสงสัยว่าหลายหน้าแย่งอันดับคีย์เวิร์ดเดียวกัน (เช่น `/pricing/motorcycle-transport` vs `/pricing/motorcycle-2026`) | `"ใช้ skill gsc-mcp/cannibalization-check ตรวจหน้าแย่งอันดับทั้งหมดในเว็บ"` |
| **`content-opportunities`** | `.claude/skills/gsc-mcp/content-opportunities/SKILL.md` | เมื่อต้องการหา Quick Wins อันดับ 4–20 และคำค้นที่ Impression สูงแต่ CTR ต่ำ | `"ใช้ skill gsc-mcp/content-opportunities หาคีย์เวิร์ด Quick Wins รอบ 90 วัน"` |
| **`indexing-audit`** | `.claude/skills/gsc-mcp/indexing-audit/SKILL.md` | เมื่อต้องการตรวจหน้าที่ไม่ถูก Index หรือถูก Canonical ไปหน้าอื่น | `"ใช้ skill gsc-mcp/indexing-audit ตรวจสถานะ index ของหน้า /areas/* และ /pricing/*"` |
| **`seo-weekly-report`** | `.claude/skills/gsc-mcp/seo-weekly-report/SKILL.md` | เมื่อต้องการสรุปผล SEO รายสัปดาห์จาก GSC แบบรวดเร็ว | `"ใช้ skill gsc-mcp/seo-weekly-report สรุปผล GSC สัปดาห์นี้ของ wms-transport.com"` |

---

## สูตรลัดแนะนำสำหรับ WMS TRANSPORT (Quick-Pick)

1. **เช็กอันดับ + หาคำค้น Quick Win:** เรียก `gsc` MCP + `gsc-mcp/content-opportunities`
2. **แก้หน้าแย่งอันดับ (Cannibalization):** เรียก `gsc` MCP + `gsc-mcp/cannibalization-check`
3. **ตรวจ Technical SEO + Schema ก่อน Deploy:** เรียก `geo-seo/geo-technical` + `geo-seo/geo-schema` + รัน `npm run seo:verify`
4. **ปั้นหน้า Pillar ให้ติดทั้ง Google หน้า 1 และ AI Overview:** เรียก `seo-geo-aeo` + `geo-seo/geo-citability` + `geo-seo/geo-llmstxt`
