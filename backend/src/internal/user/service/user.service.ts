import { Injectable, Inject } from '@nestjs/common';
import { User } from '../entity/user.entity';
import { v4 as uuidv4 } from 'uuid';
import { UserRepository } from '../repository/user.repository';

@Injectable()
export class UserService {
  @Inject(UserRepository)
  private userRepository: UserRepository;

  async createUser(body: User): Promise<User> {
    return await this.userRepository.create(body);
  }
  async getByEmail(email: string) {
    return await this.userRepository.findByEmail(email);
  }

  async getByDni(dni: number) {
    return await this.userRepository.findByDni(dni);
  }

  async getById(_id: string) {
    return await this.userRepository.findById(_id);
  }

  async getRolesByEmail(email: string) {
    return await this.userRepository.findRolesByEmail(email);
  }

  async setUserActive(email: string, _isActive: boolean) {
    return this.userRepository.setUserAsActive(email, _isActive);
  }

  async setUserBlocked(email: string, _isBlocked: boolean) {
    return this.userRepository.setUserAsBlocked(email, _isBlocked);
  }

  async updateUserPassword(email: string, _password: string) {
    //Returning the user as a different query to be able to fetch the new updatedAt
    return await this.userRepository.updatePassword(email, _password);
  }

  async findAllSellers(): Promise<User[]> {
    //Find all sellers, not admins
    return await this.userRepository.findAllUsers();
  }

  async findAllUsers(): Promise<User[]> {
    //Find all sellers, not admins
    return await this.userRepository.findAllUsers();
  }

  public generateUser(name: string,email: string, dni: number,userPhone: string, lastName: string, _avatar: string, _password: string): User {
    let user: User = new User();
    user.id = uuidv4();
    user.name = name;
    user.dni = dni;
    user.phone_area = "No";
    user.phone_number = userPhone;
    user.lastName = lastName;
    user.avatar = _avatar;
    user.email = email;
    user.emailconfirmed = true;
    user.isactive = true;
    user.isblocked = false;
    user.password = _password;
    user.createdat = new Date();
    user.updatedat = new Date();
    return user;
  }
  public generateAdmin(_name: string, _email: string, _password: string): User {
    let user: User = new User();
    user.id = uuidv4();
    user.name = _name;
    user.email = _email;
    user.password = _password;
    user.createdat = new Date();
    user.updatedat = new Date();
    return user;
  }
  async addToDiscountAmount(_amount: number, _user: User): Promise<any> {
    return await this.userRepository.addToDiscountAmount(_amount, _user);
  }
  async restartUserDiscount(_user: User): Promise<any> {
    return await this.userRepository.restartUserDiscount(_user);
  }
  
  public async updateAvatar(_userId: string, _avatar: string): Promise<User> {
    return await this.userRepository.updateAvatar(_userId, _avatar);
  }
}