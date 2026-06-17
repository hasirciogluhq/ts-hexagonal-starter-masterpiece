import { cron } from "bun";
import type { TBookUseCases } from "../http/handler";
import type { CScheduleUseCase } from "@/modules/books/application/usecases/schedule.useCase";

export class CCron {
  constructor(private readonly scheduleUseCase: CScheduleUseCase) {}

  async registerCron() {
    // cron("* * * * *", async () => {
    //   // every minute
    //   await this.scheduleUseCase.execute();
    // });

    const interval = setInterval(async () => {
      console.clear();
      console.log("Executing schedule use case");
      await this.scheduleUseCase.execute();
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }
}
