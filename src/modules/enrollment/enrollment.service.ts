import {
  ConflictException,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { PrismaService } from 'src/db/database.service';
import { userPayload } from 'src/common/interfaces/user-payload.interface';

@Injectable()
export class EnrollmentService {
  constructor(private prisma: PrismaService) {}
  async enroll(user: userPayload, courseId: number) {
    const findCourse = await this.prisma.course.findUnique({
      where: { id: courseId },
    });
    if (!findCourse)
      throw new ForbiddenException('Bunday id li kurs mavjud emas');
    const existing = await this.prisma.enrollment.findUnique({
      where: { userId_courseId: { userId: user.id, courseId } },
    });
    if (existing)
      throw new ConflictException('Siz bu kursga allaqachon yozilgansiz');
    const newCourse = await this.prisma.enrollment.create({
      data: { userId: user.id, courseId },
    });
    return { message: 'Siz kursga muvafaqiyatli yozildingiz', newCourse };
  }
}
