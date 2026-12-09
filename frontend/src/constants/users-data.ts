export type UserRole = "Super Admin" | "Roaster" | "Barista" | "Customer";
export type UserStatus = "Aktif" | "Pending" | "Nonaktif";

export type User = {
  id: number;
  name: string;
  email: string;
  initials: string;
  role: UserRole;
  status: UserStatus;
  lastActive: string;
};

export const DUMMY_USERS: User[] = [
  {
    id: 1,
    name: "Raka Pratama",
    email: "raka.pratama@coffesy.id",
    initials: "RP",
    role: "Super Admin",
    status: "Aktif",
    lastActive: "Baru saja",
  },
  {
    id: 2,
    name: "Dimas Saputra",
    email: "dimas.saputra@coffesy.id",
    initials: "DS",
    role: "Roaster",
    status: "Aktif",
    lastActive: "12 menit lalu",
  },
  {
    id: 3,
    name: "Nadia Kusuma",
    email: "nadia.kusuma@coffesy.id",
    initials: "NK",
    role: "Barista",
    status: "Aktif",
    lastActive: "1 jam lalu",
  },
  {
    id: 4,
    name: "Bagas Wijaya",
    email: "bagas.wijaya@gmail.com",
    initials: "BW",
    role: "Customer",
    status: "Aktif",
    lastActive: "3 jam lalu",
  },
  {
    id: 5,
    name: "Siti Aminah",
    email: "siti.aminah@gmail.com",
    initials: "SA",
    role: "Customer",
    status: "Pending",
    lastActive: "Kemarin, 16:40",
  },
  {
    id: 6,
    name: "Yoga Permana",
    email: "yoga.permana@coffesy.id",
    initials: "YP",
    role: "Barista",
    status: "Nonaktif",
    lastActive: "14 hari lalu",
  },
  {
    id: 7,
    name: "Clara Hartono",
    email: "clara.hartono@yahoo.co.id",
    initials: "CH",
    role: "Customer",
    status: "Aktif",
    lastActive: "2 hari lalu",
  },
];