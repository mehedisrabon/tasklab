import { 
  IsString, 
  IsEmail, 
  IsNotEmpty, 
  MinLength, 
  Matches, 
  IsEnum, 
  IsNumberString 
} from 'class-validator';

export enum Gender {
  MALE = 'male',
  FEMALE = 'female',
}

export class CreatePatientDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsNotEmpty()
  age: number;

  @IsEmail()
  @IsNotEmpty()
  @Matches(/@aiub\.edu$/, { message: 'Email must belong to the aiub.edu domain' })
  email: string;

 
  @IsString()
  @MinLength(6)
  @Matches(/[A-Z]/, { message: 'Password must contain at least one uppercase letter' })
  password: string;

  
  @IsEnum(Gender, { message: 'Gender must be either male or female' })
  gender: string;


  @IsNumberString({}, { message: 'Phone number must contain only numeric characters' })
  phoneNumber: string;
}