import { Body, Controller, Get, Post, UseGuards } from "@nestjs/common";
import { ApiBadRequestResponse, ApiBearerAuth, ApiOkResponse, ApiOperation, ApiTags, ApiUnauthorizedResponse } from "@nestjs/swagger";
import { CurrentUser } from "../common/decorators/current-user.decorator";
import { JwtAuthGuard } from "./jwt-auth.guard";
import { LoginDto } from "./dto/login.dto";
import { RegisterDto } from "./dto/register.dto";
import { AuthService } from "./auth.service";

@ApiTags("Auth")
@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @ApiOperation({ summary: "Login" })
  @ApiOkResponse({ description: "Login successful." })
  @ApiBadRequestResponse({ description: "Invalid request body or validation error." })
  @Post("login")
  login(@Body() body: LoginDto) {
    return this.authService.login(body.email, body.password);
  }

  @ApiOperation({ summary: "Register" })
  @ApiOkResponse({ description: "Registration successful." })
  @ApiBadRequestResponse({ description: "Invalid request body or validation error." })
  @Post("register")
  register(@Body() body: RegisterDto) {
    return this.authService.registerAndLogin(body.name, body.email, body.password);
  }

  @ApiOperation({ summary: "Who am I" })
  @ApiBearerAuth("access-token")
  @ApiOkResponse({ description: "Authenticated user data." })
  @ApiUnauthorizedResponse({ description: "Missing, invalid, or expired token." })
  @UseGuards(JwtAuthGuard)
  @Get("who-am-i")
  whoAmI(@CurrentUser() user: { userId: string }) {
    return this.authService.getMe(user.userId);
  }
}
