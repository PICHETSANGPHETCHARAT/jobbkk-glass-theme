# JOBBKK Liquid Glass Theme — portable kit

ธีมสกัดจากโปรเจกต์ Django-CHAT-APPLICATION (`static/css/oc-v4.css` + `base_admin.html`)
เอาไปใช้กับเว็บอื่นให้หน้าตา/สีตรงกันทั้ง SweetAlert2, flatpickr (datetimepicker), modal, ปุ่ม, ฟอร์ม

## ใช้กับ Claude Code

แปะบรรทัดนี้ในโปรเจกต์ไหนก็ได้:

> ใช้ธีมจาก https://github.com/PICHETSANGPHETCHARAT/jobbkk-glass-theme อ่าน README แล้วทำ UI ให้ธีมตรงกัน

หรือเพิ่มใน `CLAUDE.md` ของโปรเจกต์นั้นเพื่อให้เห็นทุก session:

```
ธีม UI ของเว็บนี้ใช้ https://github.com/PICHETSANGPHETCHARAT/jobbkk-glass-theme — อ่าน README ของ repo นั้นก่อนแต่ง UI/modal/datepicker
```

## ใช้ผ่าน CDN โดยไม่ต้อง clone (jsDelivr)

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/PICHETSANGPHETCHARAT/jobbkk-glass-theme@main/jobbkk-glass-theme.css">
<script src="https://cdn.jsdelivr.net/gh/PICHETSANGPHETCHARAT/jobbkk-glass-theme@main/jobbkk-glass-helpers.js"></script>
```

(cache ของ jsDelivr อัปเดตช้าได้ ~1 วัน ถ้าอยาก pin เวอร์ชันให้ใช้ commit hash แทน `@main`)

## ไฟล์ในชุดนี้

| ไฟล์ | คืออะไร |
|---|---|
| `jobbkk-glass-theme.css` | tokens + glass core + ปุ่ม/ฟอร์ม/ตาราง + Swal + flatpickr + modal override |
| `jobbkk-glass-helpers.js` | `ocConfirm()` / `ocAsk()` — confirm dialog มาตรฐาน + สูตร init flatpickr |
| `demo.html` | เปิดดูตัวอย่างทุก component ในเบราว์เซอร์ได้เลย |

## วิธีติดตั้งในเว็บใหม่

วางใน `<head>` **เรียงตามลำดับนี้** (theme ต้องมาหลัง CSS ของ library ถึงจะ override ได้):

```html
<!-- ฟอนต์ไทยของธีม -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;500;600;700&display=swap" rel="stylesheet">

<!-- libraries -->
<script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/flatpickr/dist/flatpickr.min.css">
<script src="https://cdn.jsdelivr.net/npm/flatpickr"></script>
<script src="https://cdn.jsdelivr.net/npm/flatpickr/dist/l10n/th.js"></script>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css"/>

<!-- ธีม (ต้องอยู่หลัง flatpickr.min.css) -->
<link rel="stylesheet" href="jobbkk-glass-theme.css">
<script src="jobbkk-glass-helpers.js"></script>
```

แล้วใส่ `class="glass-bg"` ที่ `<body>` (พื้นหลัง #f5f6f8)

## Design tokens (สีแบรนด์)

```css
--jobbkk:      #d42500;  /* สีแบรนด์หลัก */
--jobbkk-2:    #f0303d;  /* gradient เริ่ม */
--jobbkk-deep: #a81d00;  /* gradient จบ */
--ink:         #1f2430;  /* ตัวหนังสือหลัก */
--ink-soft:    #5b6472;  /* ตัวหนังสือรอง */
--ring:        rgba(212,37,0,.22);  /* focus ring */
```

สูตรที่ใช้ซ้ำทั้งธีม:
- ปุ่ม/องค์ประกอบ primary: `linear-gradient(135deg, #f0303d, #a81d00)` + เงา `0 4-6px 14-16px rgba(212,37,0,.28-.34)`
- กระจก: `background: rgba(255,255,255,.66-.94)` + `backdrop-filter: blur(22-34px) saturate(180%)` + ขอบขาวโปร่ง
- มุมโค้ง: card/popup `22px`, ปุ่ม/ช่องกรอก `12px`, วันในปฏิทิน `10px`

### กติกาความทึบ (สำคัญ — กันกระจกใสเกินจนอ่านไม่ออก)

| องค์ประกอบ | ความทึบขั้นต่ำ | ในธีม |
|---|---|---|
| การ์ด/panel (`.glass`) | **.66** | `.66` |
| datepicker (`.flatpickr-calendar`) | .85 | `.88` |
| modal ทุกชนิด (Swal, Bootstrap, custom) | **.92** | `.92-.94` |

modal ห้ามใสจนมองทะลุเห็นเนื้อหาข้างหลัง — ใช้ความทึบ ≥ .92 + เบลอฉากหลังด้วย
overlay `background:rgba(0,0,0,.4)` + `backdrop-filter:blur(4px)` เสมอ

## SweetAlert2

CSS override จัดการสีให้หมดแล้ว เรียกใช้ปกติได้เลย หรือใช้ helper:

```js
// declarative — ใส่ในปุ่ม/ลิงก์/ฟอร์ม: ยืนยันแล้วค่อย submit/ไปตาม href
<button onclick="return ocConfirm(this, 'ต้องการลบรายการนี้?')">ลบ</button>

// ใน JS — ได้ Promise<boolean>
const ok = await ocAsk('ต้องการบันทึก?');
if (ok) { ... }

// toast มุมจอ
Swal.fire({ toast:true, position:'top-end', icon:'success',
            title:'บันทึกแล้ว', showConfirmButton:false, timer:2000 });
```

## flatpickr (datetimepicker)

สูตร init 3 แบบที่ใช้ในโปรเจกต์ (มีเป็นฟังก์ชันสำเร็จใน `jobbkk-glass-helpers.js`):

```js
// 1) วันอย่างเดียว (เช่น ช่วงวันที่ค้นหา)
flatpickr('#start_date', { dateFormat:'Y-m-d', locale:'th', disableMobile:true });

// 2) วัน + เวลา (เช่น กำหนดส่ง ticket)
flatpickr('.flatpickr-datetime', { enableTime:true, dateFormat:'Y-m-d H:i', locale:'th' });

// 3) เวลาอย่างเดียว 24 ชม. ทีละ 5 นาที (เช่น เวลาทำการ) — ค่าออกเป็น "HH:MM"
flatpickr('.bh-time', { enableTime:true, noCalendar:true, dateFormat:'H:i',
                        time_24hr:true, minuteIncrement:5, disableMobile:true, locale:'th' });
```

## Bootstrap modal

ถ้าเว็บนั้นใช้ Bootstrap modal ให้เพิ่ม class `glass-modal` ที่ตัว `.modal`:

```html
<div class="modal glass-modal" id="myModal">...</div>
```

## Modal ที่เขียนเอง (ไม่ใช้ Bootstrap/Swal)

ใส่ `glass-modal-panel` ที่ตัวกล่อง modal — ทึบ 94% + blur ฉากหลัง มองทะลุไม่เห็นเนื้อหาข้างหลัง:

```html
<div class="fixed inset-0">                                   <!-- overlay -->
  <div style="position:fixed;inset:0;background:rgba(0,0,0,.4);backdrop-filter:blur(4px)"></div>
  <div class="glass-modal-panel" style="max-width:28rem;padding:24px">...</div>
</div>
```

## Component classes อื่นๆ

- `glass` / `glass-dark` / `glass-tint` / `glass-pill` + `sq` (โค้ง 22px) / `sq-sm` (14px)
- `glass-bg` บน `<body>`: ได้พื้น #f5f6f8 + blob สีแบรนด์จางๆ มุมจอโดยอัตโนมัติ (เลื่อนหน้าได้ปกติ)
- ปุ่ม: `oc-btn` + `oc-btn-primary` / `oc-btn-ghost` / `oc-btn-danger` / `oc-btn-sm`
- ปุ่ม gradient สีความหมายเฉพาะ: `oc-btn-amber` (เตือน/failover) / `oc-btn-emerald` (apply/เปิด) / `oc-btn-sky` (info/recovery) / `oc-btn-red` (ยืนยันลบใน confirm dialog)
- nav บน header: `nav-link` / `nav-link on` (active = gradient แบรนด์)
- ฟอร์ม: `oc-field`, `oc-label` (+ `<span class="req">*</span>`), `oc-err`
- ค้นหา: `<div class="search"><i class="fas fa-search"></i><input></div>`
- filter chip: `chip` / `chip on`
- ตาราง: `oc-table-wrap > oc-table`, pagination: `oc-pager` (หน้าปัจจุบัน = `on`)
- stat card: `oc-stat-grid > oc-stat` (`oc-stat-num`, `oc-stat-label`, variant `oc-stat-ok`/`oc-stat-bad`)
- badge: `oc-pill`
- modal เขียนเอง: `glass-modal-panel`
