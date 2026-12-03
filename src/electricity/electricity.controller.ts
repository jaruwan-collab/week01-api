import { Controller, Get, Query, BadRequestException } from '@nestjs/common';
import { ElectricityService } from './electricity.service.js';

@Controller('electricity')
export class ElectricityController {
  constructor(private readonly electricityService: ElectricityService) { }

  @Get()
  calculate(
    @Query('units') units?: string,
    @Query('type') type?: string,
  ) {
    // 1 ค่าที่รับจากส่วนสอบถามเป็นข้อความเสมอ ต้องแปลงเป็นตัวเลข
    const u = Number(units);

    // 2 ตรวจจำนวนหน่วย: ต้องมีค่า เป็นจำนวนเต็ม และตั้งแต่ 0 ขึ้นไป
    if (units === undefined || units.trim() === '' || !Number.isInteger(u) || u < 0) {
      throw new BadRequestException('units ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }

    // 3 ตรวจประเภท: ต้องเป็น residential หรือ business เท่านั้น
    if (type === undefined || !this.electricityService.isValidType(type)) {
      throw new BadRequestException('type ต้องเป็น residential หรือ business');
    }

    // 4 ส่งค่าที่ตรวจแล้วให้ Service คำนวณ
    return this.electricityService.calculate(u, type);
  }
}