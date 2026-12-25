# เก็บรายชื่อลูกค้าจากเว็บ และแจ้งเตือนใน LINE

ฟอร์มบนเว็บส่งอีเมลเหมือนเดิม แล้วส่งสำเนาอีกชุดมาที่สคริปต์นี้ สคริปต์บันทึกลง Google Sheet ก่อน แล้วค่อยแจ้งใน LINE
ถ้า LINE มีปัญหา รายชื่อก็ยังอยู่ในชีต ช่อง "แจ้ง LINE" จะบอกว่าแจ้งสำเร็จไหม

## ฝั่ง Google
1. สร้าง Google Sheet แล้วเปิด Extensions > Apps Script
2. วาง `Code.gs` และ `appsscript.json` (เปิดให้เห็นไฟล์หลังได้ที่ Project Settings)
3. เลือกฟังก์ชัน `ทดสอบ` กด Run > Review permissions > ลิงก์แดง "Go to ... (unsafe)" (ปุ่ม Back to safety คือยกเลิก) > ติ๊กครบ > Continue จะมีแถวทดสอบขึ้นในชีต
4. Deploy > New deployment > Web app: Execute as **Me**, Who has access **Anyone**
5. เอาที่อยู่ที่ลงท้ายด้วย `/exec` ไปใส่ใน `LEAD_BACKUP_URL` ที่ `src/leads.js`

แก้โค้ดภายหลัง ให้ใช้ Deploy > Manage deployments > Edit > New version ที่อยู่เดิมจะไม่เปลี่ยน

## ฝั่ง LINE
1. LINE Official Account Manager > Settings > Messaging API > เปิดใช้
2. LINE Developers Console > channel นั้น > แท็บ Messaging API > ออก Channel access token (long-lived)
3. แท็บ Basic settings > คัดลอก "Your user ID" (ขึ้นต้นด้วย U) คนที่รับแจ้งเตือนต้องเป็นเพื่อนกับบัญชีร้าน
4. Apps Script > Project Settings > Script Properties: ใส่ `LINE_TOKEN` และ `LINE_TO` (หลายคนคั่นด้วยจุลภาค)

ห้ามใส่ token ในโค้ดหรือส่งทางแชต
