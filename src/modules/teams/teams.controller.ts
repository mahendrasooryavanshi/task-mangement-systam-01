import { Controller, Get, Post, Patch, Delete, Param, Body, UseGuards, Req } from '@nestjs/common';
import { TeamsService } from './teams.service';
import { AddMemberDto, CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('teams')
export class TeamsController {
  constructor(private readonly teamsService: TeamsService) { }

  @Post()
  create(@Body() dto: CreateTeamDto, @Req() req: any) {
    const userId = req.user.id;
    console.log('CreateTeamDto', dto); // should log { name: 'Dev Team' }
    return this.teamsService.create(dto, userId);
  }

  @Get()
  findAll() {
    return this.teamsService.findAll();
  }
  // @Get(':{id}')
  // findOne(@Param('id') id: number) {
  //   return this.teamsService.findOne(id);
  // }

  // @Patch(':id')
  // update(@Param('id') id: number, @Body() dto: UpdateTeamDto) {
  //   return this.teamsService.update(id, dto);
  // }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.teamsService.remove(+id);
  }

  @Post(':id/members')
  addMember(@Param('id') id: number, @Body() dto: AddMemberDto) {
    return this.teamsService.addMember(+id, dto);
  }
}
