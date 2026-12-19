
import { ApiProperty } from "@nestjs/swagger";

export class UserResponse {
    @ApiProperty()
    username: string;
}
