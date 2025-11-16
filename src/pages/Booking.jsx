import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Booking() {
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [isBooked, setIsBooked] = useState(false);
  const navigate = useNavigate();

  const station = {
    name: 'Central World – ชั้น B2',
    date: 'วันที่ 28 พฤศจิกายน 2568',
    available: '6/10',
    power: '150 kW',
    amenities: 'Wi-Fi ฟรี, ร้านกาแฟ, ห้องน้ำ, ระบบรักษาความปลอดภัย, พื้นที่พักผ่อน, ร้านอาหาร'
  };

  const handleBook = () => {
    if (startTime && endTime) {
      setIsBooked(true);
    }
  };

  const handleFinish = () => {
    navigate('/');
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">{station.name}</h1>
      <p className="mb-4">{station.date}</p>

      {!isBooked ? (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">เลือกเวลาเริ่มต้นและสิ้นสุด</h2>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium mb-2">เริ่ม:</label>
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="w-full p-2 border rounded"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">ถึง:</label>
              <input
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="w-full p-2 border rounded"
              />
            </div>
          </div>
          <div className="mb-4">
            <p><strong>ข้อมูลจุดชาร์จ:</strong> {station.available}, {station.power}</p>
            <p><strong>รายละเอียดเพิ่มเติม:</strong> {station.amenities}</p>
          </div>
          <button
            onClick={handleBook}
            disabled={!startTime || !endTime}
            className="bg-blue-600 text-white px-4 py-2 rounded disabled:bg-gray-400"
          >
            จองเลย
          </button>
        </div>
      ) : (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">ยืนยันการจองสำเร็จ</h2>
          <div className="mb-4">
            <p><strong>รายละเอียดการจอง:</strong></p>
            <p>เวลา {startTime} - {endTime}</p>
            <p><strong>ข้อมูลจุดชาร์จ:</strong> {station.available}, {station.power}</p>
            <p><strong>รายละเอียดเพิ่มเติม:</strong> {station.amenities}</p>
          </div>
          <button
            onClick={handleFinish}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            เสร็จสิ้น
          </button>
        </div>
      )}
    </div>
  );
}
