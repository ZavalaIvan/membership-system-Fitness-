export interface Gym {
  id: string
  name: string
  address: string
  neighborhood: string
  description: string
  classTypes: string[]
  image: string
  gallery: string[]
  rating: number
  classes: ClassItem[]
}

export interface ClassItem {
  id: string
  name: string
  instructor: string
  gymId: string
  gymName: string
  type: string
  time: string
  duration: string
  spots: number
  image: string
}

export const gyms: Gym[] = [
  {
    id: "1",
    name: "Iron Temple Merida",
    address: "Calle 60 #456 x 35 y 37, Col. Centro",
    neighborhood: "Centro Historico",
    description:
      "Un espacio moderno de entrenamiento funcional con equipamiento de ultima generacion. Ambiente motivador y entrenadores certificados que te acompanan en cada sesion.",
    classTypes: ["Funcional", "Yoga", "Pilates"],
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&h=500&fit=crop",
    ],
    rating: 4.8,
    classes: [],
  },
  {
    id: "2",
    name: "Zen Studio",
    address: "Calle Durango 284, Col. Roma Norte",
    neighborhood: "Roma Norte",
    description:
      "Estudio boutique especializado en yoga y pilates. Grupos reducidos para una atencion personalizada en un ambiente tranquilo y acogedor.",
    classTypes: ["Yoga", "Pilates"],
    image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=600&h=400&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1588286840104-8957b019727f?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=500&fit=crop",
    ],
    rating: 4.9,
    classes: [],
  },
  {
    id: "3",
    name: "Power Box Gym",
    address: "Av. Chapultepec 480, Col. Juarez",
    neighborhood: "Juarez",
    description:
      "El gimnasio ideal para quienes buscan entrenamientos intensos. Zona de pesas, area funcional y ring de boxeo en un solo lugar.",
    classTypes: ["Funcional", "Boxeo"],
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&h=400&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?w=800&h=500&fit=crop",
    ],
    rating: 4.7,
    classes: [],
  },
  {
    id: "4",
    name: "Vida Fitness",
    address: "Blvd. Manuel Avila Camacho 36, Col. Lomas",
    neighborhood: "Lomas de Chapultepec",
    description:
      "Centro deportivo premium con alberca, area de cardio, salon de clases grupales y spa. Tu bienestar integral en un solo lugar.",
    classTypes: ["Yoga", "Funcional", "Pilates"],
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&h=400&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800&h=500&fit=crop",
    ],
    rating: 4.6,
    classes: [],
  },
  {
    id: "5",
    name: "CrossCore Arena",
    address: "Calle Puebla 115, Col. Roma Sur",
    neighborhood: "Roma Sur",
    description:
      "Arena de entrenamiento cruzado con box de CrossFit, zona de halterofilia y area de movilidad. Comunidad apasionada por el fitness.",
    classTypes: ["Funcional", "CrossFit"],
    image: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=600&h=400&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1533681904393-9ab6ebed60d4?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=800&h=500&fit=crop",
    ],
    rating: 4.8,
    classes: [],
  },
]

export const allClasses: ClassItem[] = [
  {
    id: "c1",
    name: "Yoga Vinyasa",
    instructor: "Maria Lopez",
    gymId: "1",
    gymName: "Iron Temple CDMX",
    type: "Yoga",
    time: "07:00",
    duration: "60 min",
    spots: 5,
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop",
  },
  {
    id: "c2",
    name: "Funcional HIIT",
    instructor: "Carlos Ramirez",
    gymId: "1",
    gymName: "Iron Temple CDMX",
    type: "Funcional",
    time: "08:30",
    duration: "45 min",
    spots: 3,
    image: "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=400&h=300&fit=crop",
  },
  {
    id: "c3",
    name: "Pilates Mat",
    instructor: "Ana Garcia",
    gymId: "2",
    gymName: "Zen Studio",
    type: "Pilates",
    time: "09:00",
    duration: "50 min",
    spots: 8,
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=300&fit=crop",
  },
  {
    id: "c4",
    name: "Yoga Restaurativo",
    instructor: "Sofia Martinez",
    gymId: "2",
    gymName: "Zen Studio",
    type: "Yoga",
    time: "10:00",
    duration: "75 min",
    spots: 10,
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=300&fit=crop",
  },
  {
    id: "c5",
    name: "Box Fitness",
    instructor: "Diego Hernandez",
    gymId: "3",
    gymName: "Power Box Gym",
    type: "Boxeo",
    time: "11:00",
    duration: "45 min",
    spots: 6,
    image: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=400&h=300&fit=crop",
  },
  {
    id: "c6",
    name: "Funcional Total Body",
    instructor: "Roberto Diaz",
    gymId: "3",
    gymName: "Power Box Gym",
    type: "Funcional",
    time: "12:00",
    duration: "50 min",
    spots: 4,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
  },
  {
    id: "c7",
    name: "Power Yoga",
    instructor: "Laura Vega",
    gymId: "4",
    gymName: "Vida Fitness",
    type: "Yoga",
    time: "07:30",
    duration: "60 min",
    spots: 12,
    image: "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?w=400&h=300&fit=crop",
  },
  {
    id: "c8",
    name: "Pilates Reformer",
    instructor: "Patricia Ruiz",
    gymId: "4",
    gymName: "Vida Fitness",
    type: "Pilates",
    time: "14:00",
    duration: "50 min",
    spots: 6,
    image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400&h=300&fit=crop",
  },
  {
    id: "c9",
    name: "WOD del Dia",
    instructor: "Fernando Torres",
    gymId: "5",
    gymName: "CrossCore Arena",
    type: "CrossFit",
    time: "06:00",
    duration: "60 min",
    spots: 2,
    image: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=400&h=300&fit=crop",
  },
  {
    id: "c10",
    name: "Circuito Funcional",
    instructor: "Andrea Morales",
    gymId: "5",
    gymName: "CrossCore Arena",
    type: "Funcional",
    time: "17:00",
    duration: "45 min",
    spots: 7,
    image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=400&h=300&fit=crop",
  },
  {
    id: "c11",
    name: "Yoga Flow Matutino",
    instructor: "Maria Lopez",
    gymId: "1",
    gymName: "Iron Temple CDMX",
    type: "Yoga",
    time: "06:30",
    duration: "60 min",
    spots: 9,
    image: "https://images.unsplash.com/photo-1588286840104-8957b019727f?w=400&h=300&fit=crop",
  },
  {
    id: "c12",
    name: "Pilates con Pelota",
    instructor: "Ana Garcia",
    gymId: "2",
    gymName: "Zen Studio",
    type: "Pilates",
    time: "16:00",
    duration: "50 min",
    spots: 8,
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=300&fit=crop",
  },
]

// Assign classes to gyms
gyms.forEach((gym) => {
  gym.classes = allClasses.filter((c) => c.gymId === gym.id)
})

export const classTypes = ["Todas", "Yoga", "Funcional", "Pilates", "Boxeo", "CrossFit"]
