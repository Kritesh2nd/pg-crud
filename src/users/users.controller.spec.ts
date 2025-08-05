import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';

describe('UsersController', () => {
  let controller: UsersController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [UsersService],
    }).compile();

    controller = module.get<UsersController>(UsersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('it should create a new user', async () => {
    const user: CreateUserDto = {
      name: 'Tony Tom',
      email: 'tony@gmail.com',
      password: 'password',
      avatar: '',
    };

    const response = await controller.create(user);
    const { createdAt, updatedAt, ...responseWithoutTimestamps } = response;

    expect(responseWithoutTimestamps).toEqual({
      id: 1,
      name: 'Tony Tom',
      email: 'tony@gmail.com',
      avatar: '',
      roles: ['user'],
      active: true,
      message: 'New user created successfully',
      success: true,
    });
  });

  it('should throw an error when creating a user with duplicate email', async () => {
    const user: CreateUserDto = {
      name: 'Tony Tom',
      email: 'tony@gmail.com',
      password: 'password',
      avatar: '',
    };

    const response = await controller.create(user);
    console.log('response', response);
    expect(response).toThrow();
  });
});
