import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { LibraryService } from './library.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('library')
export class LibraryController {
  constructor(private libraryService: LibraryService) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  async getMyLibrary(@Req() req) {
    const userId = req.user.id;
    return this.libraryService.getUserLibrary(userId);
  }
}