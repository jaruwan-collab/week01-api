import { Controller, Get, Query, BadRequestException } from '@nestjs/common';
import { ShippingService } from './shipping.service.js';

@Controller('shipping')
export class ShippingController {
  constructor(private readonly shippingService: ShippingService) { }

  @Get()
  calculate(
    @Query('weight') weight?: string,
    @Query('zone') zone?: string,
  ) {
    // 1 ค่าที่รับจากส่วนสอบถามเป็นข้อความเสมอ ต้องแปลงเป็นตัวเลข
    const w = Number(weight);

    // 2 ตรวจน้ำหนัก: ต้องมีค่า เป็นตัวเลข และมากกว่า 0
    if (weight === undefined || weight === '' || !Number.isFinite(w) || w <= 0) {
      throw new BadRequestException('weight ต้องเป็นตัวเลขมากกว่า 0');
    }

    // 3 ตรวจเขต: ต้องเป็น bangkok, north หรือ south เท่านั้น
    if (zone === undefined || !this.shippingService.isValidZone(zone)) {
      throw new BadRequestException('zone ต้องเป็น bangkok, north หรือ south');
    }

    // 4 ส่งค่าที่ตรวจแล้วให้ Service คำนวณ
    return this.shippingService.calculate(w, zone);
  }
}