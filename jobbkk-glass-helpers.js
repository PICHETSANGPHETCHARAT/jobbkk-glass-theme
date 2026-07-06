/* ============================================================
   JOBBKK Liquid Glass — JS helpers (portable)
   ต้องโหลด sweetalert2 (+ flatpickr ถ้าใช้ picker) ก่อนไฟล์นี้
   สกัดจาก base_admin.html ของ Django-CHAT-APPLICATION
   ============================================================ */

/* ===== ยืนยันแบบ liquid glass (แทน native confirm) =====
   declarative: onclick/onsubmit="return ocConfirm(this, 'ข้อความ')"
   -> ยืนยันแล้ว submit ฟอร์ม/ไปตาม href ให้อัตโนมัติ */
function ocConfirm(el, message, opts) {
  Swal.fire(Object.assign({
    title: 'ยืนยัน?', text: message, icon: 'warning',
    showCancelButton: true, confirmButtonText: 'ยืนยัน', cancelButtonText: 'ยกเลิก', reverseButtons: true
  }, opts || {})).then(function (r) {
    if (!r.isConfirmed) return;
    if (el && el.tagName === 'A' && el.getAttribute('href')) { window.location.href = el.href; return; }
    var form = (el && el.closest) ? el.closest('form') : null;
    if (form) {
      // คงชื่อ/ค่าของปุ่ม submit ที่กด (ฟอร์มที่มีหลายปุ่ม name=action) เพราะ form.submit() ไม่ส่งค่าปุ่ม
      if (el && el.name && (el.tagName === 'BUTTON' || el.type === 'submit')) {
        var h = document.createElement('input');
        h.type = 'hidden'; h.name = el.name; h.value = el.value;
        form.appendChild(h);
      }
      form.submit();
    }
  });
  return false; // กัน action เดิมทำงานทันที (รอผลยืนยันแบบ async)
}

/* Promise สำหรับใช้ใน JS: ocAsk('ข้อความ').then(function(ok){ if(ok){ ... } }) */
function ocAsk(message, opts) {
  return Swal.fire(Object.assign({
    title: 'ยืนยัน?', text: message, icon: 'warning',
    showCancelButton: true, confirmButtonText: 'ยืนยัน', cancelButtonText: 'ยกเลิก', reverseButtons: true
  }, opts || {})).then(function (r) { return r.isConfirmed; });
}

/* toast มุมจอขวาบน */
function ocToast(title, icon) {
  Swal.fire({
    toast: true, position: 'top-end', icon: icon || 'success',
    title: title, showConfirmButton: false, timer: 2000, timerProgressBar: true
  });
}

window.ocConfirm = ocConfirm; window.ocAsk = ocAsk; window.ocToast = ocToast;

/* ===== flatpickr — สูตร init มาตรฐาน 3 แบบของโปรเจกต์ ===== */

/* วันอย่างเดียว (ค่า "Y-m-d") */
function ocDatePicker(selector, opts) {
  if (!window.flatpickr) return;
  return flatpickr(selector, Object.assign(
    { dateFormat: 'Y-m-d', locale: 'th', disableMobile: true }, opts || {}));
}

/* วัน + เวลา (ค่า "Y-m-d H:i") */
function ocDateTimePicker(selector, opts) {
  if (!window.flatpickr) return;
  return flatpickr(selector, Object.assign(
    { enableTime: true, dateFormat: 'Y-m-d H:i', locale: 'th', disableMobile: true }, opts || {}));
}

/* เวลาอย่างเดียว 24 ชม. ทีละ 5 นาที (ค่า "H:i") */
function ocTimePicker(selector, opts) {
  if (!window.flatpickr) return;
  return flatpickr(selector, Object.assign(
    { enableTime: true, noCalendar: true, dateFormat: 'H:i', time_24hr: true,
      minuteIncrement: 5, disableMobile: true, locale: 'th' }, opts || {}));
}

window.ocDatePicker = ocDatePicker; window.ocDateTimePicker = ocDateTimePicker; window.ocTimePicker = ocTimePicker;
