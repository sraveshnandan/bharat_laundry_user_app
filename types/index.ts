export interface IUser {
  id?: string;
  name?: string;
  email?: string;
  phone: string;
  avatar?: ImageData;
  isPhoneVerified: boolean;
  role: string;
  gender?: string;
  addresses: IAddress[];
  createdAt: Date;
  updatedAt: Date;
}

export interface IAddress {
  id: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  latitude: number;
  longitude: number;
  isDefault: boolean;
  createdAt: Date;
  updatedAt: Date;
  userId: IUser | string;
}

export interface IAddressPayload {
  street: string;
  city: string;
  state: string;
  postalCode: string;
  latitude: number;
  longitude: number;
}
export interface IBanner {
  _id?: string;
  title: string;
  description: string;
  image?: ImageData;
  bg_color: string;
  cta_button_text: string;
  sub_cta_text?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface IService {
  _id?: string;
  name: string;
  description: string;
  image: {
    public_id: string;
    url: string;
  };
  categories?: string[];
  createdBy?: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface UpdateProfilePayload {
  name: string;
  email: number;
  gender: string;
  avatar: ImageData;
}

export interface ImageData {
  public_id: string;
  url: string;
}

export interface IMenuItem {
  title: string;
  icon: any;
  path: string;
  end?: boolean;
}
