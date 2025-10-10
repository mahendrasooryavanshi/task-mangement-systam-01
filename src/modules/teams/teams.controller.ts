import { Controller, Get, Post, Patch, Delete, Param, Body, UseGuards, Req } from '@nestjs/common';
import { TeamsService } from './teams.service';
import { AddMemberDto, AddMembersDto, CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ApiBearerAuth } from '@nestjs/swagger';

@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
@Controller('teams')
export class TeamsController {
  constructor(private readonly teamsService: TeamsService) { }

  @Post()
  create(@Body() dto: CreateTeamDto, @Req() req: any) {
    return this.teamsService.create(dto, req.user.userId);
  }

  @Post('add-members')
  async addMembers(@Body() dto: AddMembersDto, @Req() req) {
    const userId = req.user.userId; // or req.user.sub depending on your JWT strategy
    return this.teamsService.addMembers(dto, userId);
  }

  @Get()
  findAll() {
    return this.teamsService.findAll();
  }


  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.teamsService.findOne(id);
  }



  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.teamsService.remove(+id);
  }
}
