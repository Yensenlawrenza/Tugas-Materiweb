import { Module } from '@nestjs/common';
import { MemberModule } from './member/member.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [PrismaModule, MemberModule],
})
export class AppModule {}
