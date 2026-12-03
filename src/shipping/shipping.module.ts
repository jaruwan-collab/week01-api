// นำเข้า Decorator @Module จาก NestJS สำหรับประกาศโมดูล
import { Module } from '@nestjs/common';
// นำเข้า ShippingService สำหรับให้บริการคำนวณค่าจัดส่งพัสดุ (ใช้ .js ตามรูปแบบ ESM)
import { ShippingService } from './shipping.service.js';
// นำเข้า ShippingController สำหรับรับและจัดการ HTTP request ของเส้นทาง /shipping
import { ShippingController } from './shipping.controller.js';

// กำหนด metadata ของโมดูล ShippingModule
@Module({
  controllers: [ShippingController], // ลงทะเบียน Controller ที่อยู่ในโมดูลนี้
  providers: [ShippingService], // ลงทะเบียน Service ให้ NestJS ทำ Dependency Injection ได้
})
// ส่งออกคลาสโมดูลเพื่อนำไป import ใช้งานต่อใน AppModule
export class ShippingModule {}