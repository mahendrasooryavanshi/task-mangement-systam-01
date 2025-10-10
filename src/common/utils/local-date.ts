// src/common/utils/local-date.ts
import * as moment from "moment-timezone";

export class LocalDate extends Date {
  constructor();
  constructor(value: number | string | Date);
  constructor(
    year: number,
    month: number,
    date?: number,
    hours?: number,
    minutes?: number,
    seconds?: number,
    ms?: number
  );
  constructor(...args: any[]) {
    if (args.length === 0) {
      // Default = IST now
      super(moment.tz("Asia/Kolkata").toDate().getTime());
    } else {
      // Forward all normal Date constructor args
      super(...(args as [any]));
    }
  }

  static now(): number {
    return moment.tz("Asia/Kolkata").toDate().getTime();
  }

  static today(): LocalDate {
    return new LocalDate();
  }
}
