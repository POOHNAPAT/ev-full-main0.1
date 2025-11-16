import React from 'react';

export default function Profile() {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-6">Profile</h1>
      <h2 className="text-2xl font-semibold text-center mb-8">ข้อมูลผู้ใช้</h2>

      <div className="text-center mb-8">
        <p className="text-xl">นาย xxxx xxxxx</p>
      </div>

      <div className="mb-8">
        <h3 className="text-xl font-semibold mb-4">Applications</h3>
        <div className="space-y-4">
          <div className="p-4 border rounded">
            <p>ประวัติการใช้งาน</p>
          </div>
          <div className="p-4 border rounded">
            <p>วิธีการชำระเงิน</p>
          </div>
        </div>
      </div>

      <div className="text-center space-x-4">
        <button className="bg-blue-600 text-white px-4 py-2 rounded">เพิ่มพาหนะ</button>
        <button className="bg-red-600 text-white px-4 py-2 rounded">Log out</button>
      </div>
    </div>
  );
}
