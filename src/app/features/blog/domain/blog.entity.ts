import { ImageObject } from '../../../common/types';

export interface Blog {
  _id: string;
  title: string;
  category: string;
  description: string;
  images: ImageObject;
  createdAt: Date;
  updatedAt: Date;
}
