import { Controller, Post } from '@nestjs/common';
import { AppService } from './app.service';
import { TransactionHashResponse } from './type';


@Controller("/token")
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Post(':address/pause')
  pause(
  ): Promise<TransactionHashResponse> {
    return this.appService.pause()
  }

  @Post(':address/unpause')
  unpause(
  ): Promise<TransactionHashResponse> {
    return this.appService.unpause()
  }
}
