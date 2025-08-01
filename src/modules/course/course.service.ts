import {
  ConflictException,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { PrismaService } from 'src/db/database.service';

@Injectable()
export class CourseService {
  constructor(private prisma: PrismaService) {}
  async getAllCourses() {
    return await this.prisma.course.findMany();
  }
  async createCourse(dto: CreateCourseDto) {
    const findCourse = await this.prisma.course.findUnique({
      where: { name: dto.name },
    });
    if (findCourse)
      throw new ConflictException('Bunday kurs allaqachon mavjud');
    const newCourse = await this.prisma.course.create({ data: dto });
    return { message: 'Kurs muvafaqiyatli yaratildi', courseId: newCourse.id };
  }
  async updateCourse(id: number, dto: UpdateCourseDto) {
    const findCourse = await this.prisma.course.findUnique({ where: { id } });
    if (!findCourse) throw new ForbiddenException('Bunday kurs topilmadi');
    const updated = await this.prisma.course.update({
      where: { id },
      data: dto,
    });
    return { message: 'Kurs malumotlari yangilandi', updated };
  }
  async deleteCourse(id: number) {
    const findCourse = await this.prisma.course.findUnique({ where: { id } });
    if (!findCourse) throw new ForbiddenException('Bunday kurs topilmadi');
    await this.prisma.course.delete({ where: { id } });
    return 'Kurs ochirib yuborildi';
  }
}
