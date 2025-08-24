import { Injectable, Logger } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';

@Injectable()
export class CustomMailerService {
  private readonly logger = new Logger(CustomMailerService.name);
  
  constructor(private readonly mailerService: MailerService) {}

  async sendAdminRegistrationEmail(email: string, name: string): Promise<void> {
    try {
      await this.mailerService.sendMail({
        to: email,
        subject: 'Welcome to Smart Bus Portal',
        template: 'adminRegistration', 
        context: {
          name,
        },
      });
      this.logger.log(`Registration email sent successfully to ${email}`);
    } catch (error) {
      this.logger.error(`Failed to send registration email to ${email}`, error.stack);
      throw new Error(`Failed to send registration email: ${error.message}`);
    }
  }
}