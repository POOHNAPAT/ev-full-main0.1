import React from 'react';

export default function Reviews() {
  const reviews = [
    {
      id: 1,
      user: 'ผู้ชายใส่เสื้อสีฟ้า',
      text: 'สถานี EV charger ให้บริการดีมากครับ สถานที่สะอาด มีกาแฟบริการสำหรับรอชาร์จ มีจุดนั่งรอที่สะดวกสบาย และยังมีระบบจองล่วงหน้า ช่วยให้มั่นใจได้ว่าจะไม่เสียเวลามาแล้วไม่มีที่ชาร์จ ทำให้การชาร์จรถไฟฟ้าเป็นเรื่องง่ายและไม่น่าเบื่ออีกต่อไปเลยครับ'
    },
    {
      id: 2,
      user: 'ผู้ชายใส่เสื้อสีฟ้า',
      text: 'ระบบ EV charger ใช้งานง่ายมาก เข้าใจได้ไม่ยากเลยครับ ตั้งแต่การค้นหาสถานีไปจนถึงการจ่ายเงิน มีขั้นตอนที่ชัดเจนและรวดเร็ว ไม่ต้องเสียเวลามานั่งงมกับขั้นตอนที่ยุ่งยากเหมือนบางที่ แถมยังมีตัวเลือกปลั๊กชาร์จหลายแบบรองรับรถทุกรุ่นด้วย (อย่างในรูปแสดงว่ารองรับปลั๊กชาร์จหลายแบบ)'
    },
    {
      id: 3,
      user: 'ผู้หญิงใส่เสื้อสีชมพู',
      text: 'สถานีชาร์จมีความปลอดภัยดีค่ะ มีไฟส่องสว่างตอนกลางคืน ทำให้ผู้หญิงอย่างเราอุ่นใจในการชาร์จตอนดึกๆ แถมพนักงานยังดูแลและให้คำแนะนำอย่างดีเมื่อเกิดปัญหาเล็กน้อย บริการดีเยี่ยมและน่าเชื่อถือมากค่ะ'
    },
    {
      id: 4,
      user: 'ผู้ชายใส่เสื้อสีเทา',
      text: 'แอพพลิเคชั่นใช้งานง่ายมาก ไม่เคยเจอปัญหาในการเชื่อมต่อหรือการเริ่ม/หยุดชาร์จเลย แถมยังสามารถดูสถานะการชาร์จและค่าใช้จ่ายได้แบบเรียลไทม์ ทำให้ควบคุมค่าใช้จ่ายได้ง่ายขึ้น'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-6">Review</h1>
      <h2 className="text-2xl font-semibold text-center mb-8">สรุปคะแนนและรีวิว</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="text-center p-4 border rounded">
          <p className="text-4xl font-bold text-blue-600">4.8</p>
          <p>คะแนนเฉลี่ย</p>
        </div>
        <div className="text-center p-4 border rounded">
          <p className="text-4xl font-bold text-green-600">5</p>
          <p>รีวิวทั้งหมด</p>
        </div>
        <div className="text-center p-4 border rounded">
          <p className="text-4xl font-bold text-purple-600">86%</p>
          <p>ความพึงพอใจ</p>
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-xl font-semibold mb-4">การให้คะแนน</h3>
        <div className="space-y-2 border rounded p-4">
          <div className="flex items-center justify-between">
            <span>5 ดาว</span>
            <div className="flex items-center">
              <div className="w-20 bg-yellow-400 h-4 rounded mr-2"></div>
              <span>★★★★★</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span>4 ดาว</span>
            <div className="flex items-center">
              <div className="w-16 bg-yellow-400 h-4 rounded mr-2"></div>
              <span>★★★★☆</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span>3 ดาว</span>
            <div className="flex items-center">
              <div className="w-12 bg-yellow-400 h-4 rounded mr-2"></div>
              <span>★★★☆☆</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span>2 ดาว</span>
            <div className="flex items-center">
              <div className="w-8 bg-yellow-400 h-4 rounded mr-2"></div>
              <span>★★☆☆☆</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span>1 ดาว</span>
            <div className="flex items-center">
              <div className="w-4 bg-yellow-400 h-4 rounded mr-2"></div>
              <span>★☆☆☆☆</span>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">รีวิวจากผู้ใช้งาน</h3>
        <div className="space-y-4">
          {reviews.map(review => (
            <div key={review.id} className="p-4 border rounded bg-gray-50">
              <p className="font-semibold mb-2">{review.user}</p>
              <p>{review.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
