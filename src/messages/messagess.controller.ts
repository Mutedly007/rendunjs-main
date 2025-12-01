import { Body, Controller, Get, Injectable, Param, Post } from '@nestjs/common';
import { MessageDTO } from './dtos/create-messages.dto';
import { MessagesService } from './messages.service';


@Controller('messages')
@Injectable()
export class MessagessController {
    constructor(private readonly messagesService: MessagesService) {

        

    }
    // @Get()
    // listMessages() {}

    // @Get(':id')
    // getMessage(@Param("id") id:string) {
    //     //yaffichi fil console taa el server 
    //     console.log(id)
    //     //yaffichi fil console taa el site
    //     return {id}
    // }


    @Post()
    createMessage(@Body() body) {
       //< console.log(body)
       // return {body}>
       return this.messagesService.create(body.content, body.status);
    }
}
