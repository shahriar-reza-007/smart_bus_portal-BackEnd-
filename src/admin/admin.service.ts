import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { AdminEntity } from './entities/admin.entity';
import { CreateAdminDto } from './dto/createAdmin.dto';
import { UpdateAdminDto } from './dto/updateAdmin.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AdminService {
  mailerService: any;
  constructor(
    @InjectRepository(AdminEntity) 
    private adminRepository: Repository<AdminEntity>,
  ) {}

  async findAll(): Promise<AdminEntity[]> {
    return this.adminRepository.find();
  }

  async findOne(id: number): Promise<AdminEntity> {
    const admin = await this.adminRepository.findOneBy({ id });
    if (!admin) {
      throw new NotFoundException(`Admin with ID ${id} is not Found`);
    }
    return admin;
  }

  async sendAdminRegistrationEmail(email: string, name: string) {
  await this.mailerService.sendMail({
    to: email,
    subject: 'Admin Registration Confirmation',
    template: 'adminRegistration', 
  });
}

  
async findByEmail(email: string): Promise<AdminEntity | null> {
  return this.adminRepository.findOne({ 
    where: { mail: ILike(email) },
    relations: ['buses']
  });
}

public static readonly SALT_ROUNDS = 10;
async create(createAdminData: CreateAdminDto): Promise<AdminEntity> {
  const hashedPassword = await bcrypt.hash(createAdminData.password, AdminService.SALT_ROUNDS);

  const newAdmin = this.adminRepository.create({
    ...createAdminData,
    password: hashedPassword,
  });

  return this.adminRepository.save(newAdmin);
}

async comparePasswords(plainPass: string, hashedPass: string): Promise<boolean> {
    return bcrypt.compare(plainPass, hashedPass);
  }

 async update(id: number, updateAdminData: UpdateAdminDto): Promise<AdminEntity> {
    const adminToUpdate = await this.findOne(id);
    
    if (updateAdminData.password) {
      updateAdminData.password = await bcrypt.hash(updateAdminData.password, 10);
    }
    
    Object.assign(adminToUpdate, updateAdminData);
    return this.adminRepository.save(adminToUpdate);
  }

  async remove(id: number): Promise<void> {
    const adminToDelete = await this.findOne(id);
    await this.adminRepository.remove(adminToDelete);
  }

  async updateCountry(id: number, country: string): Promise<AdminEntity> {
    const admin = await this.findOne(id);
    admin.country = country;
    return this.adminRepository.save(admin);
  }

  async findByJoiningDate(date: Date): Promise<AdminEntity[]> {
    return this.adminRepository
      .createQueryBuilder('admin')
      .where('DATE(admin.joiningDate) = :date', { 
        date: date.toISOString().split('T')[0] 
      })
      .getMany();
  }

  async findWithDefaultCountry(): Promise<AdminEntity[]> {
    return this.adminRepository.find({ where: { country: 'Unknown' } });
  }

  async updatePhotoPath(id: number, filename: string): Promise<AdminEntity> {
    const admin = await this.findOne(id);
    admin.photoPath = filename;
    return this.adminRepository.save(admin);
  }

  async getPhotoPath(id: number): Promise<string> {
    const admin = await this.findOne(id);
    if (!admin.photoPath) {
      throw new NotFoundException('Photo not found for this admin');
    }
    return admin.photoPath;
  }
}