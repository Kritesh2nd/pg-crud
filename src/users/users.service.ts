import {
  Injectable,
  NotAcceptableException,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly configService: ConfigService,
  ) {}

  getSaltRounds(): number {
    const rounds: string =
      this.configService.get<string>('BCRYPT_SALT_ROUNDS') || '';
    if (rounds.length == 0) throw new NotFoundException('Salt Round Missing');
    return parseInt(rounds, 10);
  }

  async create(createUserDto: CreateUserDto) {
    const user = new User();

    if (await this.userRepository.findOneBy({ email: createUserDto.email }))
      throw new NotAcceptableException('User with this email already exists');

    user.name = createUserDto.name;
    user.email = createUserDto.email;
    user.password = await bcrypt.hash(
      createUserDto.password,
      this.getSaltRounds(),
    );
    user.avatar = createUserDto.avatar ? createUserDto.avatar : '';

    user.roles = ['user'];
    user.active = true;

    const newUser = await this.userRepository.save(user);
    const { password, ...userWithoutPassword } = newUser;

    return {
      ...userWithoutPassword,
      message: 'New user created successfully',
      success: true,
    };
  }

  async findAll() {
    const users = await this.userRepository.find();
    const usersAndMessage = {
      message:
        users.length == 0
          ? 'No user in database'
          : 'Users retrived successfully',
      success: true,
      ...users,
    };

    return usersAndMessage;
  }

  async findOneUser(id: number) {
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) throw new NotFoundException('User Not Found');
    return user;
  }

  async findOne(id: number) {
    const user = await this.findOneUser(id);
    const { password, ...userWithoutPassword } = user;

    return userWithoutPassword;
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const user = await this.findOneUser(id);

    if (await this.userRepository.findOneBy({ email: updateUserDto.email }))
      throw new NotAcceptableException('User with this email already exists');

    Object.assign(user, updateUserDto);
    const updaetdUser = await this.userRepository.save(user);

    const { password, ...userWithoutPassword } = updaetdUser;
    return {
      message: 'User updated successfully',
      success: true,
      ...userWithoutPassword,
    };
  }

  async remove(id: number) {
    const user = await this.findOneUser(id);
    const deletedUser = await this.userRepository.remove(user);

    const { password, ...userWithoutPassword } = deletedUser;
    return {
      message: 'User deleted successfully',
      success: true,
      ...userWithoutPassword,
    };
  }
}
