# Upscale VIP Paifreelance 1.0 Beta

โครงการนี้พัฒนาต่อยอดจาก Upscayl 2.15.0 โดยคง workflow และ engine ประมวลผลเดิมไว้เป็นหลัก

## สิ่งที่ปรับใน Beta ชุดแรก
- เปลี่ยนชื่อผลิตภัณฑ์และ metadata ของ Windows installer เป็น Upscale VIP Paifreelance
- กำหนดเวอร์ชันเป็น 1.0.0-beta.1
- ปรับ design tokens เป็น Navy + Cyan โดยไม่รื้อ layout และ component เดิม
- แยกงานพัฒนาบน branch `paifreelance-v1.0-beta` ไม่แก้ `main`

## ข้อจำกัดการทดสอบ
การเปลี่ยนแปลงนี้ยังไม่ใช่ไฟล์ติดตั้งที่ผ่านการ build หรือทดสอบบน Windows ต้องติดตั้ง dependencies, ตรวจสอบ Windows native binaries และ Vulkan runtime แล้วรัน `npm run dist:win` บน Windows ก่อนแจกสมาชิก

## License
ต้นทาง Upscayl ใช้ AGPL-3.0 โปรดคง notices และจัดเตรียม source code/ข้อกำหนดที่ AGPL กำหนดสำหรับการแจกจ่าย binary ที่ดัดแปลง
