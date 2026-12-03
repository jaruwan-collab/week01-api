// นำเข้าเครื่องมือสำหรับสร้างโมดูลทดสอบใน NestJS และฟังก์ชันของ Jest
import { Test, TestingModule } from '@nestjs/testing';
// นำเข้า ShippingController ที่ต้องการทดสอบ (ใช้ .js ตามรูปแบบ ESM ของโปรเจกต์)
import { ShippingController } from './shipping.controller.js';
// นำเข้า ShippingService ที่ ShippingController ต้องพึ่งพา (Dependency Injection)
import { ShippingService } from './shipping.service.js';

// เริ่มกลุ่มชุดทดสอบ (test suite) สำหรับ ShippingController
describe('ShippingController', () => {
  // ตัวแปรเก็บ instance ของ controller ที่สร้างขึ้นใหม่ในแต่ละเคสทดสอบ
  let controller: ShippingController;

  // ทำงานอัตโนมัติก่อนรันแต่ละ unit test (it) เพื่อเตรียมสภาพแวดล้อมให้สะอาด
  beforeEach(async () => {
    // สร้าง testing module จำลองเหมือนโมดูลจริงของ NestJS
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ShippingController], // ลงทะเบียน controller ที่จะทดสอบ
      providers: [ShippingService], // ลงทะเบียน service ที่จำเป็นต้องฉีดให้ controller
    }).compile(); // คอมไพล์โมดูลทดสอบให้พร้อมใช้งาน

    // ดึง instance ของ ShippingController ออกจาก testing module มาใช้งาน
    controller = module.get<ShippingController>(ShippingController);
  });

  // เคสทดสอบพื้นฐาน: ตรวจสอบว่าสร้าง ShippingController สำเร็จและไม่เป็น undefined/null
  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});