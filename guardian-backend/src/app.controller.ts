import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';

@Controller()
export class AppController {
  @Get('health')
  @ApiOperation({ summary: 'Health endpoint' })
  @ApiResponse({
    status: 200,
    description: 'App is healthy',
    schema: { example: { ok: true } },
  })
  health(): { ok: boolean } {
    return { ok: true };
  }
}
