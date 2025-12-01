import { Module } from '@nestjs/common';
import { MessagessController } from './messagess.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Message } from './messages.entity';
import { MessagesService } from './messages.service';

@Module({
  imports: [TypeOrmModule.forFeature([Message])],
  providers: [MessagesService],
  controllers: [MessagessController]
})
export class MessagesModule {}
