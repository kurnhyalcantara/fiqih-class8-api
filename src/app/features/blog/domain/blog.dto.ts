import { ImageObject } from '../../../common/types';

export interface CreateBlogDto {
  title: string;
  description: string;
  images: ImageObject;
  category: string;
}

export interface UpdateBlogDto {
  title: string;
  description: string;
  images: ImageObject;
  category: string;
}
