export type CreateUserPayload = {
  name: string;
  email: string;
  role: string;
  status: string;
  emailVerified: boolean;
};

export type UserStatCardProps = {
  title: string;
  value: string | number;
  sub: string;
  icon: React.ReactNode;
  subColor?: string;
  isLoading?: boolean;
};