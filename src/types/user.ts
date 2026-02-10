export interface User {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  avatar: string;
  school: string | null;
  title: string;
  main_skill: string;
  secondary_skills: string[] | null;
  description: string;
  active: boolean;
  phone_number: string | null;
}
