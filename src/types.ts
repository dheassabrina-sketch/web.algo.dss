export interface Course {
  id: string;
  title: string;
  description: string;
  price: number;
  category: 'Marketing' | 'Tech' | 'Business' | 'Design' | 'Self-Growth';
  level: 'Pemula' | 'Menengah' | 'Lanjut';
  instructor: string;
  thumbnail: string;
  duration: string;
  isFree?: boolean;
}

export interface NavItem {
  label: string;
  href: string;
}
