export interface RegisterStudentDto {
  name: string;
  mobile: string;
  password: string;
  type: string;
}

export interface LoginStudentDto {
  mobile: string;
  password: string;
}

export interface RegisterAdminDto {
  username: string;
  name: string;
  mobile: string;
  email: string;
  password: string;
  rePassword: string;
}

export interface LoginAdminDto {
  username: string;
  password: string;
}
