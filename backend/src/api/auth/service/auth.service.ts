import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { User } from '@/internal/user/entity/user.entity';
import { RegisterDto, LoginDto, LoginResponseDto, ForgotPasswordDto, ForgotChangePasswordDto, ForgotPasswordRegenerateDto, ChangePasswordDto, UpdateUsernameDto, RegisterAdminDto, UpdateAvatarDto } from '../dto/auth.dto';
import { AuthHelper } from '../helper/auth.helper';
import { v4 as uuidv4 } from 'uuid';
import { UserService } from '@/internal/user/service/user.service';
import { ConfirmEmailService } from '@/internal/confirmEmail/service/confirmemail.service';
import { ConfirmEmailDto } from '@/internal/confirmEmail/dto/confirmemail.dto';
import { ConfirmEmail } from '@/internal/confirmEmail/entity/confirmemail.entity';
import { ForgotPasswordService } from '@/internal/forgotPassword/service/forgotpassword.service';
import { ForgotPassword } from '@/internal/forgotPassword/entity/forgotpassword.entity';
import ForgotPasswordTokenPayload from '@/internal/forgotPassword/interfaces/ForgotPasswordTokenPayload.interface';
import { RoleAssignmentService } from '@/internal/roleAssignment/service/roleassignment.service';
import { Role } from '@/internal/role/entity/role.entity';
import { DoSpacesService } from '@/api/spaces/service/spaces.service';
import { RoleService } from '@/internal/role/service/role.service';
import EmailService from '@/common/helper/email.helper';

@Injectable()
export class AuthService {

  @Inject(DoSpacesService)
  private readonly doSpacesService: DoSpacesService;

  @Inject(AuthHelper)
  private readonly helper: AuthHelper;

  @Inject(EmailService)
  private readonly emailService: EmailService;

  @Inject(ConfirmEmailService)
  private readonly confirmEmailService: ConfirmEmailService;

  @Inject(ForgotPasswordService)
  private readonly forgotPasswordService: ForgotPasswordService;

  @Inject(UserService)
  private readonly userService: UserService;

  @Inject(RoleService)
  private readonly roleService: RoleService;

  @Inject(RoleAssignmentService)
  private readonly roleAssignmentService: RoleAssignmentService;

  public async register(body: RegisterDto, _avatar: any): Promise<any> {
    var avatarURL = null;
    const { name, email, dni, userPhone, lastName}: RegisterDto = body;
    const randomPassword = Math.random().toString(36).slice(-6);

    let userByEmail: User = await this.userService.getByEmail(email);
    if (userByEmail) {
      throw new HttpException('Error: Este email ya se encuentra en uso', HttpStatus.CONFLICT);
    }
    let userByDni: User = await this.userService.getByDni(dni);
    if (userByDni) {
      throw new HttpException('Error: El DNI ya se encuentra en uso', HttpStatus.CONFLICT);
    }
    await this.emailService.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Registro Veterinaria OhMyDog",
      html: "Usted ha sido registrado en la veterinaria OhMyDog! <br/> Su contraseña generada automaticamente es : " + randomPassword + " <br/> Una vez ingrese a la app, podra modificarla si lo desea <br/> Estamos agradecidos de contar con su apoyo.",
    })
    let user = await this.userService.createUser(
      this.userService.generateUser(name, email, dni, userPhone, lastName, avatarURL, this.helper.encodePassword(randomPassword))
    );
    //const emailRecord = await this.createConfirmEmailRecord(user);
    //If all the previous processes were successful create the user in the database
      await this.assignUserRole(user);
      return {
        "message": "El usuario fue creado exitosamente.",
        "statusCode": HttpStatus.OK
      }
  }

  public async getUserRoles(bearer: string): Promise<any> {
    const decodedToken = await this.helper.decode(bearer);
    return {
      "name":decodedToken.userName,
      "roles":decodedToken.roles,
      "statusCode": HttpStatus.OK
    }
  }

  public async registerAdmin(body: RegisterAdminDto): Promise<any> {
    const { name, email, password }: RegisterAdminDto = body;

    let userByEmail: User = await this.userService.getByEmail(email);
    if (userByEmail) {
      throw new HttpException('You can\'t use this email.', HttpStatus.CONFLICT);
    }

    let user = await this.userService.createUser(
      this.userService.generateAdmin(name, email, this.helper.encodePassword(password))
    );
    const emailRecord = await this.createConfirmEmailRecord(user);

    if (emailRecord) {
      await this.assignUserRole(user);
      await this.assignAdminRole(user);
      return {
        "message": "Admin created successfully.",
        "statusCode": HttpStatus.OK
      }
    }
  }

  public async login(body: LoginDto): Promise<LoginResponseDto | never> {
    const { email, password }: LoginDto = body;
    const user: User = await this.userService.getRolesByEmail(email);
    
    if (!user) {
      throw new HttpException('Este mail no existe en la base de datos', HttpStatus.NOT_FOUND);
    }

    const isPasswordValid: boolean = this.helper.isPasswordValid(password, user.password);

    if (!isPasswordValid) {
      throw new HttpException('Contraseña Invalida.', HttpStatus.NOT_FOUND);
    }

    let response: LoginResponseDto = new LoginResponseDto();
    response.token = this.helper.generateToken(user);
    response.name = user.name;
    response.avatar = user.avatar;
    return response;
  }

  public async adminLogin(body: LoginDto): Promise<LoginResponseDto | never> {
    const { email, password }: LoginDto = body;
    const user: User = await this.userService.getRolesByEmail(email);

    if (!user) {
      throw new HttpException('Invalid email or password.', HttpStatus.NOT_FOUND);
    }

    const isPasswordValid: boolean = this.helper.isPasswordValid(password, user.password);

    if (user.isblocked) {
      throw new HttpException('The user is blocked, please contact an admin.', HttpStatus.UNAUTHORIZED);
    }

    if (!isPasswordValid) {
      throw new HttpException('Invalid email or password.', HttpStatus.NOT_FOUND);
    }

    if (!user.isactive) {
      throw new HttpException('Please confirm your email.', HttpStatus.UNAUTHORIZED);
    }

    let isAdmin = false;
    user.roleAssignment?.forEach(function (ra) {
      if (ra.role?.name == "Admin") isAdmin = true;
    })

    if (isAdmin) {
      let response: LoginResponseDto = new LoginResponseDto();
      response.token = this.helper.generateToken(user);
      response.name = user.name;
      return response;
    }
    throw new HttpException('You\'re not an admin.', HttpStatus.UNAUTHORIZED);
  }

  public async findAllUsers(): Promise<User[]> {
    return await this.userService.findAllUsers();
  }
  public async forgotPassword(body: ForgotPasswordDto): Promise<any> {
    const { email }: ForgotPasswordDto = body;
    const user: User = await this.userService.getByEmail(email);

    if (!user) {
      throw new HttpException('User not found.', HttpStatus.NOT_FOUND);
    }

    const forgotPasswordRecord: ForgotPassword = await this.forgotPasswordService.createForgotPasswordRecord(email, user);
    if (forgotPasswordRecord) {
      return {
        "message": "Recovery email sent successfully.",
        "statusCode": HttpStatus.OK
      }
    }
  }

  public async forgotPassword_regenerate(body: ForgotPasswordRegenerateDto): Promise<any> {
    const { token }: ForgotPasswordRegenerateDto = body;
    //Do verifications, if the token is expired continue.
    //If the JWT token was manipulated, we are not sending another one
    const payload: ForgotPasswordTokenPayload = await this.helper.decodeEmailConfirmationToken(token, true)

    //If the token is valid there is no need to regenerate
    if (!this.verifyIfExpired(payload.exp)) {
      throw new HttpException('The token is still valid.', HttpStatus.BAD_REQUEST);
    }

    const forgotPasswordRecord: ForgotPassword = await this.forgotPasswordService.getById(payload.recordId);
    if (forgotPasswordRecord.isused) {
      throw new HttpException('The token has already been used.', HttpStatus.BAD_REQUEST);
    }

    let forgotPasswordDto: ForgotPasswordDto = new ForgotPasswordDto();
    forgotPasswordDto.email = payload.email;
    await this.forgotPasswordService.setAsIsUsed(payload.recordId); //To avoid regenerating from the same record
    return this.forgotPassword(forgotPasswordDto); //Re-send
  }

  public async forgotPassword_change(body: ForgotChangePasswordDto): Promise<any> {
    const { token, password }: ForgotChangePasswordDto = body;
    const payload: ForgotPasswordTokenPayload = await this.helper.decodeEmailConfirmationToken(token, false);
    let user: User = await this.userService.getByEmail(payload.email);
    const forgotPasswordRecord: ForgotPassword = await this.forgotPasswordService.getById(payload.recordId);

    //If it doesn't find a user or a forgot password record, throw exception
    if (!user || !forgotPasswordRecord) {
      throw new HttpException('User not found.', HttpStatus.NOT_FOUND);
    }

    if (forgotPasswordRecord.isused) {
      throw new HttpException('The token has already been used.', HttpStatus.BAD_REQUEST);
    }

    //isPasswordValid will verify the new password against the old one, same method used for the login.
    if (this.helper.isPasswordValid(password, user.password)) {
      throw new HttpException('Your new password should be different.', HttpStatus.BAD_REQUEST);
    }

    user = await this.forgotPasswordService.changePassword(payload.email, this.helper.encodePassword(password));
    await this.forgotPasswordService.setAsIsUsed(payload.recordId);
    if (user) {
      return {
        "message": "Password changed successfully.",
        "statusCode": HttpStatus.OK
      }
    }
  }

  public async changePassword(body: ChangePasswordDto): Promise<any> {

    const { email, password, newPassword }: ChangePasswordDto = body;

    try {

      const login: LoginDto = new LoginDto;
      login.email = email;
      login.password = password;

      const result = await this.login(login);

      const user = await this.userService.updateUserPassword(login.email, this.helper.encodePassword(newPassword));

      if (user != null) {
        return {
          "message": "La contraseña fue cambiada exitosamente.",
          "statusCode": HttpStatus.OK
        }
      }
    } catch (error) {
      throw new HttpException(error, HttpStatus.BAD_REQUEST);
    }
  }


  public async refresh(bearer: string): Promise<string> {
    //this.repository.update(user.id, { lastLoginAt: new Date() });
    const userInfo = await this.helper.decode(bearer);
    const user: User = await this.userService.getByEmail(userInfo.email);
    return this.helper.generateToken(user);
  }

  public async validateEmail(token: string): Promise<any> {
    const { email, tokenId } = await this.helper.decodeEmailConfirmationToken(token, false);
    const user = await this.userService.getByEmail(email);
    let confirmEmailRecord: ConfirmEmail = await this.confirmEmailService.getById(tokenId);

    if (user.isactive) {
      throw new HttpException('Email already confirmed.', HttpStatus.BAD_REQUEST);
    }

    await this.userService.setUserActive(email, true);
    confirmEmailRecord = await this.confirmEmailService.setAsIsConfirmed(confirmEmailRecord.id);
    if (confirmEmailRecord.isconfirmed) {
      return {
        "message": "Email confirmed.",
        "statusCode": HttpStatus.OK
      }
    }
  }

  public async validateEmail_regenerate(token: string): Promise<any> {
    const { email, tokenId, exp } = await this.helper.decodeEmailConfirmationToken(token, true);
    if (!this.verifyIfExpired(exp)) {
      throw new HttpException('The token is still valid.', HttpStatus.BAD_REQUEST);
    }
    const user = await this.userService.getByEmail(email);

    let confirmEmailRecord: ConfirmEmail = await this.confirmEmailService.getById(tokenId);

    if (user.isactive) {
      throw new HttpException('Email already confirmed.', HttpStatus.BAD_REQUEST);
    }

    if (confirmEmailRecord.isconfirmed) {
      throw new HttpException('The token has already been used.', HttpStatus.BAD_REQUEST);
    }

    let newConfirmEmailRecord = await this.createConfirmEmailRecord(user); //create a new confirmation token and send email
    if (newConfirmEmailRecord) {
      return {
        "message": "New token sent.",
        "statusCode": HttpStatus.OK
      }
    }
  }

  public async validateEmail_resend(email: string): Promise<any> {
    const user = await this.userService.getByEmail(email);
    if (!user) {
      throw new HttpException('User not found.', HttpStatus.NOT_FOUND);
    }

    if (user.isactive) {
      throw new HttpException('Email already confirmed.', HttpStatus.BAD_REQUEST);
    }

    let confirmEmailRecord: ConfirmEmail = await this.confirmEmailService.getNotUsedByEmail(email);
    const payload = await this.helper.decodeEmailConfirmationToken(confirmEmailRecord.token, true);

    //Verify if there is an active token in the database and re-send the email
    if (!this.verifyIfExpired(payload.exp)) {
      this.confirmEmailService.sendVerificationLink(email, confirmEmailRecord.token);
      return {
        "message": "Token sent.",
        "statusCode": HttpStatus.OK
      }
    }

    let newConfirmEmailRecord = await this.createConfirmEmailRecord(user); //create a new confirmation token and send email
    if (newConfirmEmailRecord) {
      return {
        "message": "New token sent.",
        "statusCode": HttpStatus.OK
      }
    }
  }

  private async assignUserRole(_user: User) {
    const _role: Role = await this.roleService.getRoleByName('User');
    if (_role) {
      return await this.roleAssignmentService.createRoleAssignment(_user, _role);
    }
  }

  private async assignAdminRole(_user: User) {
    const _role: Role = await this.roleService.getRoleByName('Admin');
    if (_role) {
      return await this.roleAssignmentService.createRoleAssignment(_user, _role);
    }
  }

  //Utility methods
  private verifyIfExpired(_dateNumber: number) {
    let exp = _dateNumber * 1000;
    if (new Date(Date.now()) > new Date(exp)) {
      return true;
    }
    return false;
  }

  private async createConfirmEmailRecord(user: User): Promise<ConfirmEmail> {
    const emailDto: ConfirmEmailDto = { user: user, emailAddress: user.email, tokenId: uuidv4() };
    return await this.confirmEmailService.createConfirmEmail(emailDto);
  }
}