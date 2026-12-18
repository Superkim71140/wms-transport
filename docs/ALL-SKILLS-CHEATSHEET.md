# คู่มือเลือกใช้ Skills & MCP Servers ทั้งหมดของโปรเจกต์ — WMS TRANSPORT

ศูนย์รวมคำสั่งและแนวทางเลือกใช้ทุก Skill ในโปรเจกต์ (`.claude/skills/`, `.agent/skills/`, `.mcp.json`) แบ่งเป็น 4 หมวดชัดเจน เพื่อให้เรียกใช้งานซ้ำได้ทันทีโดยไม่ต้องจำพาธ

---

## หมวด 1: UI / UX & Brand Systems

| Skill | พาธ | เมื่อไหร่ควรเลือกใช้ | ตัวอย่าง Prompt / คำสั่ง |
|---|---|---|---|
| **`impeccable`** (`/polish`, `/distill`, `/quieter`, `/normalize`) | `.claude/skills/impeccable/impeccable/SKILL.md` | เมื่อต้องการขัดเกลา UI ให้ดูพรีเมียม ลดความรก/สีพาสเทลแบบ AI และคุมระบบดีไซน์ให้เป็นเนื้อเดียวกัน | `"ใช้ impeccable /distill และ /polish ปรับดีไซน์การ์ด #aeo-home ให้เข้ากับโทน Navy/Blue ของ WMS"` |
| **`frontend-design`** (Anthropic) | `.claude/skills/anthropic-design/frontend-design/SKILL.md` | เมื่อออกแบบ Section ใหม่หรือปรับหน้า Landing Page ให้มีเอกลักษณ์ ไม่ดูเป็นเทมเพลตสำเร็จรูป | `"ใช้ anthropic-design/frontend-design ออกแบบตารางเปรียบเทียบบริการหน้าแรกใหม่"` |
| **`brand-guidelines`** (Anthropic) | `.claude/skills/anthropic-design/brand-guidelines/SKILL.md` | เมื่อวางระบบสี โลโก้ ฟอนต์ และความต่างแสง (Contrast) บนพื้นเข้ม/พื้นสว่างให้ตรงอัตลักษณ์แบรนด์ | `"ใช้ anthropic-design/brand-guidelines ตรวจความคมชัดของโลโก้ WMS บน Navbar และ Footer พื้นสีกรมท่า"` |
| **`web-design-guidelines`** (Vercel) | `.claude/skills/vercel-design/web-design-guidelines/SKILL.md` | เมื่อต้องการตรวจ UX/Accessibility, Touch Target ≥48px, Responsive และ Typography ก่อนปล่อยจริง | `"ใช้ vercel-design/web-design-guidelines ตรวจหน้า /pricing/* บนมือถือ 390px"` |
| **`react-best-practices`** (Vercel) | `.claude/skills/vercel-design/react-best-practices/SKILL.md` | เมื่อต้องการปรับแต่ง React/Next.js Performance, Server vs Client Component, Bundle และ Core Web Vitals | `"ใช้ vercel-design/react-best-practices ตรวจ LCP/INP และ hydration ของหน้าแรก"` |
| **`ui-ux-pro-max`** | Global Skill (`ui_ux_pro_max`) | เมื่อต้องการ Pattern UX/Conversion, ตารางเปรียบเทียบ และการจัดวาง CTA ที่เน้นอัตราการทัก LINE/โทร | `"ใช้ ui-ux-pro-max ปรับโครงสร้าง Hero และปุ่ม CTA ให้กดง่ายบนมือถือ"` |

---

## หมวด 2: SEO & Local SEO

| Skill | พาธ | เมื่อไหร่ควรเลือกใช้ | ตัวอย่าง Prompt / คำสั่ง |
|---|---|---|---|
| **`open-seo/seo-audit`** | `.claude/skills/open-seo/seo-audit/SKILL.md` | เมื่อต้องการตรวจ Technical + On-Page SEO ครบชุด (Canonical, OG, Indexation, CTR Anomalies) | `"ใช้ open-seo/seo-audit ตรวจหน้า /pricing/moving และ /pricing/freight"` |
| **`open-seo/keyword-research`** | `.claude/skills/open-seo/keyword-research/SKILL.md` | เมื่อต้องการแตกคีย์เวิร์ดใหม่และจัด Cluster แยก Intent ก่อนสร้างหน้า | `"ใช้ open-seo/keyword-research แตกกลุ่มคีย์เวิร์ด รถรับจ้างใกล้ฉัน และแยก Intent"` |
| **`open-seo/rank-tracking`** | `.claude/skills/open-seo/rank-tracking/SKILL.md` | เมื่อต้องการติดตามอันดับคีย์เวิร์ดหลักรายสัปดาห์และตรวจหน้าตกอันดับ | `"ใช้ open-seo/rank-tracking สรุปอันดับ 20 คีย์เวิร์ดหลักสัปดาห์นี้"` |
| **`open-seo/competitor-gap`** | `.claude/skills/open-seo/competitor-gap/SKILL.md` | เมื่อต้องการเทียบช่องว่างคีย์เวิร์ดและเนื้อหากับคู่แข่งรถรับจ้างหน้า 1 | `"ใช้ open-seo/competitor-gap วิเคราะห์ช่องว่างเนื้อหาระหว่าง WMS กับคู่แข่งหน้า 1"` |
| **`open-seo/content-brief`** | `.claude/skills/open-seo/content-brief/SKILL.md` | เมื่อต้องการสร้างโครงร่าง H1–H3, FAQ และตารางข้อมูลก่อนเขียนบทความหรือหน้า Pillar | `"ใช้ open-seo/content-brief สร้างโครงร่างบทความเปรียบเทียบรถรับจ้าง"` |
| **`open-seo/backlink-check`** | `.claude/skills/open-seo/backlink-check/SKILL.md` | เมื่อต้องการวางแผน Local Citation และตรวจโปรไฟล์ลิงก์ย้อนกลับ | `"ใช้ open-seo/backlink-check วางแผนสร้าง Local Citation โซนสมุทรสาครและฝั่งธนฯ"` |
| **`open-seo/seo-vs-ads`** | `.claude/skills/open-seo/seo-vs-ads/SKILL.md` | เมื่อต้องการตัดสินใจว่าคำค้นไหนควรดัน SEO และคำไหนควรทำ Google Ads | `"ใช้ open-seo/seo-vs-ads แยกงบ SEO vs Google Ads สำหรับคำค้นส่งมอเตอร์ไซค์"` |
| **`claude-seo`** | `claude-seo/` | ใช้ตรวจโครงสร้าง Programmatic Local SEO, Anti-Cannibalization และ Sitemap Hygiene | `"ใช้ claude-seo ตรวจความซ้ำซ้อนระหว่าง Zone Hub กับหน้า District"` |

---

## หมวด 3: AEO / GEO & AI Search

| Skill / MCP | พาธ / Config | เมื่อไหร่ควรเลือกใช้ | ตัวอย่าง Prompt / คำสั่ง |
|---|---|---|---|
| **`geo-optimizer` + `geo-mcp`** | `.claude/skills/geo-optimizer/SKILL.md` + `.mcp.json` | เมื่อต้องการสแกนคะแนน GEO 0–100, เช็ก AI Crawlers (`robots.txt`) และความพร้อม AI Search | `"ใช้ geo-optimizer MCP รัน geo audit บน https://wms-transport.com"` |
| **`geo-seo/geo-citability`** | `.claude/skills/geo-seo/skills/geo-citability/SKILL.md` | เมื่อต้องการเขียนย่อหน้า Direct Answer 40–60 คำ ให้ ChatGPT/Perplexity/AI Overview ดึงไปอ้างอิง | `"ใช้ geo-citability ปรับย่อหน้า Direct Answer ของหน้า /pricing/motorcycle-transport"` |
| **`geo-seo/geo-schema`** | `.claude/skills/geo-seo/skills/geo-schema/SKILL.md` | เมื่อต้องการออกแบบ/ตรวจ JSON-LD (`Organization`, `MovingCompany`, `OfferCatalog`, `HowTo`, `Speakable`) | `"ใช้ geo-schema ตรวจ Entity Graph และ JSON-LD ทั้ง 4 หน้า Pillar"` |
| **`geo-seo/geo-llmstxt`** | `.claude/skills/geo-seo/skills/geo-llmstxt/SKILL.md` | เมื่อต้องการสร้างหรืออัปเดต `public/llms.txt` และ `public/llms-full.txt` ให้ตรงราคาและสเปกล่าสุด | `"ใช้ geo-llmstxt อัปเดต public/llms.txt หลังปรับราคาใหม่"` |
| **`geo-seo/geo-crawlers`** | `.claude/skills/geo-seo/skills/geo-crawlers/SKILL.md` | เมื่อต้องการตรวจสิทธิ์ AI Bots (`OAI-SearchBot`, `PerplexityBot`, `ClaudeBot`, `GPTBot`) ใน `robots.ts` | `"ใช้ geo-crawlers ตรวจกฎ robots.ts ว่าเปิดรับ AI Search Bots ครบหรือไม่"` |
| **`geo-seo` Suite (อื่น ๆ)** | `.claude/skills/geo-seo/skills/*` | ใช้สำหรับ `geo-audit`, `geo-content`, `geo-technical`, `geo-compare`, `geo-brand-mentions`, `geo-platform-optimizer`, `geo-report` | `"ใช้ geo-platform-optimizer ปรับหน้า / ให้ติด Google AI Overviews"` |
| **`seo-geo-aeo`** | `.claude/skills/seo-geo-aeo/SKILL.md` | เมื่อต้องการกรอบตรวจรวม SEO + AEO + GEO ในรอบเดียว | `"ใช้ seo-geo-aeo ตรวจหน้า /pricing/freight ทั้ง SEO, AEO และ GEO"` |
| **`open-seo/ai-visibility`** | `.claude/skills/open-seo/ai-visibility/SKILL.md` | เมื่อต้องการวัดและเพิ่มโอกาสที่แบรนด์ WMS TRANSPORT จะถูกอ้างอิงในคำตอบของ AI | `"ใช้ open-seo/ai-visibility ประเมินการถูกอ้างอิงของ WMS ในกลุ่มคำค้นรถรับจ้าง"` |

---

## หมวด 4: Clean Code (Ponytail) & GSC MCP

| Skill / MCP | พาธ / Config | เมื่อไหร่ควรเลือกใช้ | ตัวอย่าง Prompt / คำสั่ง |
|---|---|---|---|
| **`ponytail`** | `.agent/skills/ponytail/SKILL.md` | ใช้เป็นวินัยเขียนโค้ดทุกงาน: แก้ให้เล็กที่สุด ครบทุกจุด ไม่เพิ่มแพ็กเกจหรือ Abstraction เกินจำเป็น | `"ใช้โหมด ponytail แก้บั๊กนี้ด้วย diff ที่เล็กและสะอาดที่สุด"` |
| **`ponytail-review`** | `.agent/skills/ponytail-review/SKILL.md` | ใช้รีวิว Diff ก่อน Commit/Deploy เพื่อหาบั๊ก ช่องโหว่ หรือโค้ดซ้ำซ้อน | `"รัน ponytail-review ตรวจไฟล์ที่แก้ทั้งหมดก่อน push ขึ้น Vercel"` |
| **`ponytail-audit`** | `.agent/skills/ponytail-audit/SKILL.md` | ใช้สแกนคุณภาพทั้ง Repo เพื่อหาจุดช้า โค้ดตาย หรือส่วนที่ควรยุบรวม | `"รัน ponytail-audit ตรวจทั้งโปรเจกต์"` |
| **`ponytail-debt`** | `.agent/skills/ponytail-debt/SKILL.md` | ใช้รวบรวมคอมเมนต์ `shortcut:` ที่ผัดผ่อนไว้เป็นบัญชีหนี้เทคนิค | `"รัน ponytail-debt เช็กรายการ shortcut ค้างอยู่"` |
| **`gsc` MCP** (`Suganthans-GSC-MCP`) | `.mcp.json` + `scripts/run-gsc-mcp.mjs` | เมื่อต้องการดึงข้อมูลจริงจาก Google Search Console (Quick Wins อันดับ 4–20, Cannibalization, CTR) | `"ใช้ gsc MCP ดึง quick_wins รอบ 90 วันและ cannibalization_check ของ sc-domain:wms-transport.com"` |
| **`gsc-backup` MCP** (`mcp-gsc`) | `.mcp.json` + `.claude/skills/gsc-mcp/` | ใช้สำรองเมื่อ `gsc` ตัวหลักขัดข้อง พร้อม Workflow Skills (`cannibalization-check`, `content-opportunities`, `indexing-audit`, `seo-weekly-report`) | `"ใช้ gsc-mcp/indexing-audit ตรวจหน้าที่ยังไม่ถูก index ใน GSC"` |

---

## คำสั่งตรวจสอบคุณภาพมาตรฐานของโปรเจกต์ (6 Gates)

```bash
npm run seo:verify                                              # Gate 1: Data/Schema/Canonical/Claims
npx tsc --noEmit                                                # Gate 2: TypeScript strict check
npm run lint                                                    # Gate 3: ESLint (0 warnings)
npm run secret:check                                            # Gate 4: Secret leak scanner
npm run build                                                   # Gate 5: Next.js production build
npm run seo:verify:live                                         # Gate 6: Live HTTP 200/308/JSON-LD QA
node tools/verify-live-seo.mjs --url=https://wms-transport.com  # Post-Deploy Production Live QA
```
