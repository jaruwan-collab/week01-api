import { Injectable } from '@nestjs/common';

@Injectable()
export class FineService {
  private readonly rates: Record<string, number> = {
    general: 5,
    reserve: 20,
    reference: 50,
  };

  private readonly graceDays = 3;
  private readonly maxFine = 500;

  isValidType(type: string): boolean {
    return Object.keys(this.rates).includes(type);
  }

  calculate(days: number, type: string) {
    // ผ่อนผัน 3 วันแรก วันที่เกินคือวันที่ต้องคิดค่าปรับ
    const chargeableDays = Math.max(0, days - this.graceDays);
    const rate = this.rates[type];

    // ค่าปรับสูงสุดไม่เกิน 500 บาทต่อหนึ่งรายการ
    const total = Math.min(chargeableDays * rate, this.maxFine);

    return { days, type, chargeableDays, rate, total };
  }
}