import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { EnrollmentService } from './enrollment.service';
import { AuthGuard } from 'src/common/guards/auth.guard';
import { ParseIntPipe } from 'src/common/Pipes/parse-int.pipe';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { userPayload } from 'src/common/interfaces/user-payload.interface';
@UseGuards(AuthGuard)
@Controller('enrollment')
export class EnrollmentController {
  constructor(private readonly enrollmentService: EnrollmentService) {}
  @Get(':id')
  async enroll(
    @Param('id', ParseIntPipe) courseId: number,
    @CurrentUser() userData: userPayload,
  ) {
    return await this.enrollmentService.enroll(userData, courseId);
  }
}
