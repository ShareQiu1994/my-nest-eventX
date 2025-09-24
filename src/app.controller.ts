import { Controller, Get, Query } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

 @Get('coin')
  getCoin(@Query('assets_id') assetsId: string): any {
    const ids = assetsId.split(',').map(id => id.trim());
    return this.appService.getCoins(ids);
  }
}
