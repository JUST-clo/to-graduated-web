declare global {
  interface LoginData {
    telephone: string;
    password?: string;
    code?: string;
  }

  interface UserInfo {
    id: number | string;
    telephone: string;
    openid: string;
    email: string;
  }

  interface UserInfoDetail{
    id: number | string;
    telephone: string;
    username: string;
    email: string;
    avatar: string;
    gender: number;
    birthday: string;
    schoolName: string;
    introduction: string;
  }
}
export {};
