import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req, Query, Put } from '@nestjs/common';
import { TeamsService } from './teams.service';
import { CreateTeamDto } from './dto/create-team.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { UpdateTeamDto } from './dto/update-team.dto';

@UseGuards(JwtAuthGuard)
@Controller('teams')
export class TeamsController {
  constructor(private readonly teamsService: TeamsService) { }

  @Post()
  async create(@Body() createTeamDto: CreateTeamDto, @Req() req) {
    return await this.teamsService.create(createTeamDto, req.user.userId);
  }

  @Get()
  async findAll(
    @Query('page') page: number,
    @Query('limit') limit: number,
    @Query('order') order: 'ASC' | 'DESC',
  ) {
    return this.teamsService.findAll(page, limit, order);
  }

  @Get(':id')
  async findOne(
    @Param('id') id: string
  ) {
    return this.teamsService.findOne(id);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateTeamDto: UpdateTeamDto,
    @Req() req
  ) {
    console.log(updateTeamDto, ">>>>>>>>>>>>>> update team")
    return await this.teamsService.updateTeam(id, updateTeamDto, req.user.userId);

  }

}
