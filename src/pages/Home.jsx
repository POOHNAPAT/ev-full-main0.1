import React from 'react';
import { Link } from 'react-router-dom';

export default function Home(){
  return (
    <div className="max-w-4xl mx-auto">
      <section className="bg-gradient-to-r from-blue-100 to-blue-200 p-8 rounded-lg mb-6 text-center">
        <h1 className="text-3xl font-bold mb-2">จองจุดชาร์จรถไฟฟ้า</h1>
        <h2 className="text-2xl font-semibold mb-4">EV Charger</h2>
        <div className="mb-4">
          <input type="text" placeholder="ค้นหาสถานีชาร์จทั้งหมดในปัจจุบัน" className="w-full p-2 border rounded mb-2" />
        </div>
        <Link to="/map" className="inline-block bg-blue-600 text-white px-4 py-2 rounded">จองจุดชาร์จ</Link>
      </section>

      <section className="text-center mb-6">
        <h2 className="text-2xl font-bold">ทำไมต้องจองกับเรา</h2>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 border rounded text-center">
          <h3 className="font-bold mb-2">จองล่วงหน้า</h3>
          <p>จองได้ 24 ชั่วโมง ไม่ต้องกังวลเรื่องที่ว่าง</p>
        </div>
        <div className="p-4 border rounded text-center">
          <h3 className="font-bold mb-2">รายงานการใช้งาน</h3>
          <p>ดูสถิติการชาร์จ ค่าใช้จ่าย และข้อมูลสถานีชาร์จได้</p>
        </div>
        <div className="p-4 border rounded text-center">
          <h3 className="font-bold mb-2">รองรับทุกรุ่นรถ</h3>
          <p>รองรับปลั๊กชาร์จทุกมาตรฐาน CCS2, CHAdeMO, Type 2 และ Tesla</p>
        </div>
      </section>
    </div>
  )
}
