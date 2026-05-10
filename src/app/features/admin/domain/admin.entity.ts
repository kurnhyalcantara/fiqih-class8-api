export interface Admin {
  _id: string;
  username: string;
  name: string;
  email: string;
  mobile: string;
  password: string;
  type: 'admin';
  createdAt: Date;
  updatedAt: Date;
}
