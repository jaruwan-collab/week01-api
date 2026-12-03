import { Injectable } from '@nestjs/common';

@Injectable()
export class ElectricityService {
  private readonly serviceCharges: Record<string, number> = {
    residential: 40,
    business: 90,
  };

  private readonly tierLimit = 150; // 150 หน่วยแรก
  private readonly tier1Rate = 3;   // หน่วยละ 3 บาท
  private readonly tier2Rate = 4;   // ส่วนที่เกิน หน่วยละ 4 บาท

  isValidType(type: string): boolean {
    return Object.keys(this.serviceCharges).includes(type);
  }

  calculate(units: number, type: string) {
    // ค่าพลังงานแบบขั้นบันได
    const tier1Units = Math.min(units, this.tierLimit);
    const tier2Units = Math.max(0, units - this.tierLimit);
    const energyCharge = tier1Units * this.tier1Rate + tier2Units * this.tier2Rate;

    // ค่าบริการรายเดือน
    const serviceCharge = this.serviceCharges[type];

    return {
      units,
      type,
      energyCharge,
      serviceCharge,
      total: energyCharge + serviceCharge,
    };
  }
}