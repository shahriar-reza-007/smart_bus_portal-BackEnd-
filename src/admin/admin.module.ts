import { forwardRef, Logger, Module } from '@nestjs/common';
import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';
import { join } from 'path';
import { ServeStaticModule } from '@nestjs/serve-static';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminEntity } from './entities/admin.entity';
import { BusEntity } from './entities/bus.entity';
import { BusController } from 'src/bus/bus.controller';
import { BusService } from 'src/bus/bus.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ValidationPipe } from '@nestjs/common';
import { MailerModule } from '@nestjs-modules/mailer';
import { CustomMailerService } from '../mail/mailer.service';
import { HandlebarsAdapter } from '@nestjs-modules/mailer/dist/adapters/handlebars.adapter';
import { AuthModule} from '../auth/auth.module';
import { JwtModule } from '@nestjs/jwt';
@Module({
  imports: [
    TypeOrmModule.forFeature([AdminEntity, BusEntity]),
    forwardRef(() => AuthModule),
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', '..', 'uploads'),
      serveRoot: '/uploads',
    }),
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'isTooEasyToCrack',
      signOptions: { expiresIn: '1h' },
    }),
    MailerModule.forRoot({
      transport: {
        host: process.env.MAIL_HOST,
    port: parseInt(process.env.MAIL_PORT || '587', 10),
    secure: false, 
    //ignoreTLS: false, 
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASSWORD,
      Logger: true,
      debug: true,
        },
      },
      defaults: {
         from: '"Smart Bus Portal" <noreply@smartbusportal.com>',
      },
      template: {
       dir: join(__dirname, '..', 'templates'),
        adapter: new HandlebarsAdapter(),
        options: {
          strict: true,
        },
      },
    }),
    //AuthModule,
  ],
  controllers: [AdminController, BusController],
  providers: [AdminService, BusService, CustomMailerService, JwtAuthGuard],
  exports: [AdminService, TypeOrmModule],
})
export class AdminModule {}