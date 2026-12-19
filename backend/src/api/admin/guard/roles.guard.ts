import Role from '@/internal/role/enum/role.enum';
import { CanActivate, ExecutionContext, Inject, mixin, Type } from '@nestjs/common';
import { AuthHelper } from '@/api/auth/helper/auth.helper';
import { AuthDto } from '../dto/admin.dto';
import { JwtAuthGuard } from '@/api/auth/guard/auth.guard';

const RoleGuard = (role: Role): Type<CanActivate> => {
  class RoleGuardMixin extends JwtAuthGuard {
    @Inject(AuthHelper)
    readonly authHelper: AuthHelper;

    async canActivate(context: ExecutionContext) {
      await super.canActivate(context); //Use JwtAuthGuard for JWT token validation
      const request = context.switchToHttp().getRequest();
      const bearer = request.headers?.authorization?.replace('Bearer ', ''); //TO-DO check if it can be less hardcoded

      if (!await this.authHelper.validate(bearer)) {
        return false;
      }
      const authorization: AuthDto = await this.authHelper.decode(bearer);
      return authorization?.roles.includes(role);
    }
  }

  return mixin(RoleGuardMixin);
}
export default RoleGuard;