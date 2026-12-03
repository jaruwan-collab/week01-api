import { Injectable } from '@nestjs/common';

// คลาส Service สำหรับคำนวณค่าบริการจัดส่งพัสดุตามน้ำหนักและโซนปลายทาง
@Injectable()
export class ShippingService {
  // ตารางค่าธรรมเนียมเพิ่มเติมตามโซนปลายทาง (หน่วย: บาท)
  private readonly zoneFees: Record<string, number> = {
    bangkok: 0,
    north: 10,
    south: 25,
  };

  // ตรวจสอบว่าค่า zone ที่ส่งมาอยู่ในรายการที่กำหนดหรือไม่
  isValidZone(zone: string): boolean {
    return Object.keys(this.zoneFees).includes(zone);
  }

  // คำนวณค่าจัดส่งพัสดุจากน้ำหนัก (weight) และโซน (zone)
  calculate(weight: number, zone: string) {
    // 1 กิโลกรัมแรก 50 บาท ส่วนที่เกินคิดกิโลกรัมละ 18 บาท ปัดเศษขึ้น
    const extraKg = Math.max(0, Math.ceil(weight - 1));
    const baseFee = 50 + extraKg * 18;

    // ดึงค่าบริการตามพื้นที่จากตาราง zoneFees
    const zoneFee = this.zoneFees[zone];

    // คืนค่าผลลัพธ์การคำนวณทั้งหมดเป็นออบเจ็กต์ JSON
    return {
      weight,
      zone,
      baseFee,
      zoneFee,
      total: baseFee + zoneFee,
    };
  }
}