// Awards, newest first. Links are the public pages about each award.

export interface Recognition {
  name: string;
  date: string;
  href?: string;
}

export const recognition: Recognition[] = [
  { name: "Filippas Engel Grand Prize", date: "September 2026" },
  {
    name: "The Diana Award",
    date: "2024",
    href: "https://diana-award.org.uk/our-programmes-and-initiatives/award-and-development/roll-of-honour/roll-of-honour-2024",
  },
  {
    name: "Global Student Prize, Top 50",
    date: "September 2023",
    href: "https://globalteacherprize.org/news/global-student-prize-finalists/2023-finalists-global-student-prize/1012/1012-Kinlo-Ephriam-Tangiri",
  },
];
