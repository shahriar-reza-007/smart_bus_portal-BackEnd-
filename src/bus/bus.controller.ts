import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from '@nestjs/common';
import { BusService } from './bus.service';
import { UpdateBusDto } from './dto/updateBus.dto';
import { CreateBusDto } from './dto/createBus.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('admin/:adminId/bus')
@UseGuards(JwtAuthGuard)
export class BusController {
  constructor(private readonly busService: BusService) {}

  @Post()
  async create(
    @Param('adminId') adminId: number,
    @Body() createBusDto: CreateBusDto,
  ) {
    return this.busService.create(adminId, createBusDto);
  }

  @Get()
  async findAllForAdmin(@Param('adminId') adminId: number) {
    return this.busService.findAllForAdmin(adminId);
  }

  @Get(':busId')
  async findOne(
    @Param('adminId') adminId: number,
    @Param('busId') busId: number,
  ) {
    return this.busService.findOneForAdmin(adminId, busId);
  }

  @Put(':busId')
  async update(
    @Param('adminId') adminId: number,
    @Param('busId') busId: number,
    @Body() updateBusDto: UpdateBusDto,
  ) {
    return this.busService.update(adminId, busId, updateBusDto);
  }

  @Delete(':busId')
  async remove(
    @Param('adminId') adminId: number,
    @Param('busId') busId: number,
  ) {
    return this.busService.remove(adminId, busId);
  }
}