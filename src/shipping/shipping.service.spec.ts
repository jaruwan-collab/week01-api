// นำเข้าเครื่องมือสร้างโมดูลทดสอบจาก NestJS
import { Test, TestingModule } from '@nestjs/testing';
// นำเข้า ShippingService ที่ต้องการทดสอบ (ใช้ .js ตามรูปแบบ ESM ของโปรเจกต์)
import { ShippingService } from './shipping.service.js';

// เริ่มกลุ่มชุดทดสอบ (test suite) สำหรับ ShippingService
describe('ShippingService', () => {
  // ตัวแปรเก็บ instance ของ service ที่สร้างขึ้นใหม่ในแต่ละเคสทดสอบ
  let service: ShippingService;

  // ทำงานก่อนแต่ละ test case เพื่อสร้าง testing module และ instance ใหม่ให้สะอาด
  beforeEach(async () => {
    // สร้าง testing module จำลองโดยลงทะเบียนเฉพาะ ShippingService ใน providers
    const module: TestingModule = await Test.createTestingModule({
      providers: [ShippingService],
    }).compile(); // คอมไพล์โมดูลทดสอบให้พร้อมใช้งาน

    // ดึง instance ของ ShippingService ออกจาก testing module มาเก็บไว้ใช้งาน
    service = module.get<ShippingService>(ShippingService);
  });

  // เคสทดสอบพื้นฐาน: ตรวจสอบว่าสร้าง ShippingService ได้สำเร็จและไม่เป็น undefined/null
  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});