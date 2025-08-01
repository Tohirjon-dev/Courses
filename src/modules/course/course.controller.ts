import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  UseGuards,
  Put,
} from '@nestjs/common';
import { CourseService } from './course.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { AuthGuard } from 'src/common/guards/auth.guard';
import { RolesDeco } from 'src/common/decorators/roles.decorator';
import { ParseIntPipe } from 'src/common/Pipes/parse-int.pipe';
import { RolesGuard } from 'src/common/guards/roles.guard';

@UseGuards(AuthGuard, RolesGuard)
@Controller('course')
export class CourseController {
  constructor(private readonly courseService: CourseService) {}
  @Get()
  async getAllCourses() {
    return await this.courseService.getAllCourses();
  }
  @RolesDeco('ADMIN')
  @Post()
  async createCourse(@Body() body: CreateCourseDto) {
    return await this.courseService.createCourse(body);
  }
  @RolesDeco('ADMIN')
  @Put(':id')
  async updateCourse(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateCourseDto,
  ) {
    return await this.courseService.updateCourse(id, body);
  }
  @RolesDeco('ADMIN')
  @Delete(':id')
  async deleteCourse(@Param('id', ParseIntPipe) id: number) {
    return await this.courseService.deleteCourse(id);
  }
}
