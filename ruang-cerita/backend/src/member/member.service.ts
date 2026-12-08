import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMemberDto } from './dto/create-member.dto';
import { UpdateMemberDto } from './dto/update-member.dto';

@Injectable()
export class MemberService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateMemberDto) {
    // Skenario error 1: NIK sudah terdaftar -> 409 Conflict
    const existing = await this.prisma.member.findUnique({
      where: { nik: dto.nik },
    });
    if (existing) {
      throw new ConflictException(`NIK ${dto.nik} sudah terdaftar sebagai member`);
    }

    return this.prisma.member.create({
      data: dto,
    });
  }

  async findAll() {
    return this.prisma.member.findMany({
      orderBy: { id: 'asc' },
    });
  }

  async findOne(id: number) {
    const member = await this.prisma.member.findUnique({
      where: { id },
    });
    // Skenario error 2: member tidak ditemukan -> 404 Not Found
    if (!member) {
      throw new NotFoundException(`Member dengan id ${id} tidak ditemukan`);
    }
    return member;
  }

  async update(id: number, dto: UpdateMemberDto) {
    await this.findOne(id);
    // Jika NIK diubah, pastikan tidak bentrok dengan member lain
    if (dto.nik) {
      const duplicate = await this.prisma.member.findFirst({
        where: {
          nik: dto.nik,
          NOT: { id },
        },
      });
      if (duplicate) {
        throw new ConflictException(`NIK ${dto.nik} sudah dipakai member lain`);
      }
    }

    return this.prisma.member.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    const member = await this.findOne(id);
    await this.prisma.member.delete({
      where: { id },
    });
    return { message: `Member ${member.nama} berhasil dihapus` };
  }

  async getStats(topik?: string) {
    const where = topik ? { topik } : undefined;
    const [total, perTopik, perJenisKelamin] = await Promise.all([
      this.prisma.member.count({ where }),
      this.prisma.member.groupBy({
        by: ['topik'],
        where,
        _count: { _all: true },
        orderBy: { topik: 'asc' },
      }),
      this.prisma.member.groupBy({
        by: ['jenisKelamin'],
        where,
        _count: { _all: true },
        orderBy: { jenisKelamin: 'asc' },
      }),
    ]);

    return {
      total,
      perTopik: perTopik.map((item) => ({
        topik: item.topik,
        jumlah: item._count._all,
      })),
      perJenisKelamin: perJenisKelamin.map((item) => ({
        jenisKelamin: item.jenisKelamin,
        jumlah: item._count._all,
      })),
    };
  }
}
