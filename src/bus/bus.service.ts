import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BusEntity } from 'src/admin/entities/bus.entity';
// import { CreateAdminDto } from 'src/admin/dto/createAdmin.dto';
// import { UpdateAdminDto } from 'src/admin/dto/updateAdmin.dto';
import { CreateBusDto } from './dto/createBus.dto';
import { UpdateBusDto } from './dto/updateBus.dto';
import { AdminEntity } from '../admin/entities/admin.entity';

@Injectable()
export class BusService {
  constructor(
    @InjectRepository(BusEntity)
    private busRepository: Repository<BusEntity>,
    @InjectRepository(AdminEntity)
    private adminRepository: Repository<AdminEntity>,
  ) {}

  async create(adminId: number, createBusDto: CreateBusDto): Promise<BusEntity> {
    const admin = await this.adminRepository.findOneBy({ id: adminId });
    if (!admin) {
      throw new NotFoundException(`Admin with ID ${adminId} not found`);
    }

    const bus = this.busRepository.create({
      ...createBusDto,
      managedBy: admin,
    });
    return this.busRepository.save(bus);
  }

  async findAllForAdmin(adminId: number): Promise<BusEntity[]> {
    return this.busRepository.find({
      where: { managedBy: { id: adminId } },
    });
  }

  async findOneForAdmin(adminId: number, busId: number): Promise<BusEntity> {
    const bus = await this.busRepository.findOne({
      where: { id: busId, managedBy: { id: adminId } },
    });

    if (!bus) {
      throw new NotFoundException(`Bus with ID ${busId} not found for admin ${adminId}`);
    }

    return bus;
  }

  async update(adminId: number, busId: number, updateBusDto: UpdateBusDto): Promise<BusEntity> {
    const bus = await this.busRepository.findOne({
      where: { id: busId, managedBy: { id: adminId } },
    });

    if (!bus) {
      throw new NotFoundException(`Bus with ID ${busId} not found for admin ${adminId}`);
    }

    Object.assign(bus, updateBusDto);
    return this.busRepository.save(bus);
  }

  async remove(adminId: number, busId: number): Promise<void> {
    const bus = await this.busRepository.findOne({
      where: { id: busId, managedBy: { id: adminId } },
    });

    if (!bus) {
      throw new NotFoundException(`Bus with ID ${busId} not found for admin ${adminId}`);
    }

    await this.busRepository.remove(bus);
  }
}