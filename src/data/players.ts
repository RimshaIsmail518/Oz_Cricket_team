export interface Player {
  id: number;
  name: string;
  role: string;
  image: string;
  numberImage: string;
}

export const players: Player[] = [
  {
    id: 1,
    name: "Ahmed Daniyal",
    role: "Pakistan - Batter",
    image: "/player/player1.png",
    numberImage: "/player/player1_number.png",
  },
  {
    id: 2,
    name: "M. Nawaz",
    role: "Pakistan - Batter",
    image: "/player/player2.png",
    numberImage: "/player/player2_number.png",
  },
  {
    id: 3,
    name: "Salman Mirza",
    role: "Pakistan - Batter",
    image: "/player/player3.png",
    numberImage: "/player/player3_number.png",
  },
  {
    id: 4,
    name: "Steve Smith",
    role: "Pakistan - Batter",
    image: "/player/player4.png",
    numberImage: "/player/player4_number.png",
  },
  {
    id: 5,
    name: "Saad Masood",
    role: "Pakistan - Batter",
    image: "/player/player5.png",
    numberImage: "/player/player5_number.png",
  },
  {
    id: 6,
    name: "Sahibzada F.",
    role: "Pakistan - Batter",
    image: "/player/player6.png",
    numberImage: "/player/player6_number.png",
  },
];
