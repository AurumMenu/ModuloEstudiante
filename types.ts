
export interface Student {
  id: number;
  full_name: string;
  email: string;
  bio: string;
  avatar_url: string;
  address: string;
}

export interface Course {
  id: number;
  title: string;
  description: string;
  instructor: string;
}

export interface Achievement {
    id: number;
    name: string;
    description: string;
    type: 'gold' | 'gem' | 'diamond';
    progress: number; // 0 to 100
}

export interface Certificate {
    id: number;
    title: string;
    issuer: string;
    date_issued: string;
    description: string;
    url: string;
}
