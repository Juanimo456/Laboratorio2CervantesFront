export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  brand: string;
  stock: number;
  image: string;
  description: string;
  specifications: {
    [key: string]: string;
  };
  rating: number;
  reviews: number;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Router TP-Link Archer AX50",
    price: 129.99,
    category: "routers",
    brand: "TP-Link",
    stock: 25,
    image: "https://images.unsplash.com/photo-1606904825846-647eb07f5be2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXR3b3JrJTIwcm91dGVyJTIwcHJvZHVjdHxlbnwxfHx8fDE3NTk5NTYyNTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Router WiFi 6 de doble banda con velocidades de hasta 3 Gbps. Perfecto para gaming y streaming 4K.",
    specifications: {
      "WiFi": "WiFi 6 (802.11ax)",
      "Velocidad": "AX3000 (574 Mbps + 2402 Mbps)",
      "Puertos": "1 WAN Gigabit + 4 LAN Gigabit",
      "Antenas": "4 antenas externas",
      "CPU": "Quad-core 1.5 GHz",
      "Seguridad": "WPA3, Control parental"
    },
    rating: 4.5,
    reviews: 328
  },
  {
    id: 2,
    name: "Router ASUS RT-AX86U",
    price: 249.99,
    category: "routers",
    brand: "ASUS",
    stock: 15,
    image: "https://images.unsplash.com/photo-1750710583720-8b3bdd0f658a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXR3b3JrJTIwcm91dGVyJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NTk5NTU3Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Router gaming de alto rendimiento con WiFi 6 y puerto 2.5G para máxima velocidad.",
    specifications: {
      "WiFi": "WiFi 6 (802.11ax)",
      "Velocidad": "AX5700 (861 Mbps + 4804 Mbps)",
      "Puertos": "1 WAN 2.5G + 4 LAN Gigabit",
      "Antenas": "3 antenas externas",
      "CPU": "Quad-core 1.8 GHz",
      "Gaming": "Optimización para gaming, QoS adaptativo"
    },
    rating: 4.8,
    reviews: 512
  },
  {
    id: 3,
    name: "Switch Netgear GS308",
    price: 39.99,
    category: "switches",
    brand: "Netgear",
    stock: 50,
    image: "https://images.unsplash.com/photo-1750711731797-25c3f2551ff8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxldGhlcm5ldCUyMHN3aXRjaHxlbnwxfHx8fDE3NTk5NTYyNTJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Switch Gigabit de 8 puertos no administrado, plug and play.",
    specifications: {
      "Puertos": "8 puertos Gigabit Ethernet",
      "Velocidad": "10/100/1000 Mbps",
      "Tipo": "No administrado",
      "Capacidad": "16 Gbps",
      "Consumo": "4.8W máximo",
      "Carcasa": "Metal resistente"
    },
    rating: 4.6,
    reviews: 892
  },
  {
    id: 4,
    name: "Switch TP-Link TL-SG116",
    price: 69.99,
    category: "switches",
    brand: "TP-Link",
    stock: 35,
    image: "https://images.unsplash.com/photo-1624965439943-09e0238644e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXR3b3JrJTIwc3dpdGNoJTIwZXF1aXBtZW50fGVufDF8fHx8MTc1OTk1NTc4MHww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Switch de 16 puertos Gigabit para redes pequeñas y medianas empresas.",
    specifications: {
      "Puertos": "16 puertos Gigabit Ethernet",
      "Velocidad": "10/100/1000 Mbps",
      "Tipo": "No administrado",
      "Capacidad": "32 Gbps",
      "Ahorro de energía": "Tecnología Green Ethernet",
      "Montaje": "Rack o escritorio"
    },
    rating: 4.7,
    reviews: 445
  },
  {
    id: 5,
    name: "Cable Ethernet Cat 6 - 5m",
    price: 12.99,
    category: "cables",
    brand: "AmazonBasics",
    stock: 150,
    image: "https://images.unsplash.com/photo-1520869562399-e772f042f422?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXR3b3JrJTIwY2FibGV8ZW58MXx8fHwxNzU5OTU2MjUyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Cable de red Ethernet Cat 6 de alta velocidad con conectores RJ45 chapados en oro.",
    specifications: {
      "Categoría": "Cat 6",
      "Longitud": "5 metros",
      "Velocidad": "Hasta 10 Gbps",
      "Frecuencia": "250 MHz",
      "Blindaje": "UTP (Sin blindaje)",
      "Conectores": "RJ45 chapados en oro"
    },
    rating: 4.4,
    reviews: 1253
  },
  {
    id: 6,
    name: "Cable de Fibra Óptica LC-LC 10m",
    price: 45.99,
    category: "cables",
    brand: "Monoprice",
    stock: 80,
    image: "https://images.unsplash.com/photo-1681770678332-3a190df72091?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxldGhlcm5ldCUyMGNhYmxlcyUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzU5OTU1NzgxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Cable de fibra óptica multimodo dúplex LC a LC para conexiones de alta velocidad.",
    specifications: {
      "Tipo": "Fibra óptica multimodo",
      "Conectores": "LC a LC Dúplex",
      "Longitud": "10 metros",
      "Velocidad": "Hasta 10 Gbps",
      "Núcleo": "50/125 µm OM3",
      "Color": "Aqua (multimodo)"
    },
    rating: 4.9,
    reviews: 234
  },
  {
    id: 7,
    name: "Antena WiFi USB AC1200",
    price: 29.99,
    category: "accesorios",
    brand: "TP-Link",
    stock: 120,
    image: "https://images.unsplash.com/photo-1678852524356-08188528aed9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwYWNjZXNzb3JpZXN8ZW58MXx8fHwxNzU5OTA4Njc5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Adaptador USB WiFi de doble banda con antena de alto rendimiento.",
    specifications: {
      "WiFi": "Dual Band AC1200",
      "Velocidad": "867 Mbps (5GHz) + 300 Mbps (2.4GHz)",
      "Interfaz": "USB 3.0",
      "Antena": "Dual antena externa",
      "Compatibilidad": "Windows, Mac, Linux",
      "Seguridad": "WPA/WPA2/WPA3"
    },
    rating: 4.3,
    reviews: 567
  },
  {
    id: 8,
    name: "Organizador de Cables 24 Puertos",
    price: 18.99,
    category: "accesorios",
    brand: "StarTech",
    stock: 95,
    image: "https://images.unsplash.com/photo-1577375729078-820d5283031c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMGFjY2Vzc29yaWVzfGVufDF8fHx8MTc1OTk1NTc4MXww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Panel organizador de cables para rack de 19 pulgadas, 24 puertos.",
    specifications: {
      "Puertos": "24 puertos",
      "Tamaño": "19 pulgadas",
      "Unidades de rack": "1U",
      "Material": "Acero laminado en frío",
      "Color": "Negro",
      "Montaje": "Compatible con rack estándar"
    },
    rating: 4.7,
    reviews: 189
  },
  {
    id: 9,
    name: "Router Cisco RV340",
    price: 349.99,
    category: "routers",
    brand: "Cisco",
    stock: 10,
    image: "https://images.unsplash.com/photo-1606904825846-647eb07f5be2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXR3b3JrJTIwcm91dGVyJTIwcHJvZHVjdHxlbnwxfHx8fDE3NTk5NTYyNTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Router VPN empresarial de alto rendimiento con firewall integrado.",
    specifications: {
      "Tipo": "Router VPN empresarial",
      "Puertos WAN": "2 puertos Gigabit",
      "Puertos LAN": "4 puertos Gigabit",
      "VPN": "Hasta 50 túneles IPsec",
      "Firewall": "Stateful Packet Inspection",
      "Gestión": "Web GUI, CLI, SNMP"
    },
    rating: 4.6,
    reviews: 156
  },
  {
    id: 10,
    name: "Switch Cisco SG350-28",
    price: 449.99,
    category: "switches",
    brand: "Cisco",
    stock: 20,
    image: "https://images.unsplash.com/photo-1624965439943-09e0238644e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXR3b3JrJTIwc3dpdGNoJTIwZXF1aXBtZW50fGVufDF8fHx8MTc1OTk1NTc4MHww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Switch administrado de 28 puertos Gigabit con 4 puertos SFP combinados.",
    specifications: {
      "Puertos": "28 puertos Gigabit + 4 SFP",
      "Tipo": "Administrado L3",
      "Capacidad": "56 Gbps",
      "VLANs": "Soporta hasta 256 VLANs",
      "PoE": "No incluido",
      "Gestión": "Web, CLI, SNMP"
    },
    rating: 4.8,
    reviews: 89
  },
  {
    id: 11,
    name: "Cable Cat 7 - 15m",
    price: 24.99,
    category: "cables",
    brand: "DbillionDa",
    stock: 200,
    image: "https://images.unsplash.com/photo-1681770678332-3a190df72091?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxldGhlcm5ldCUyMGNhYmxlcyUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzU5OTU1NzgxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Cable de red plano Cat 7 con blindaje SSTP para máxima velocidad.",
    specifications: {
      "Categoría": "Cat 7",
      "Longitud": "15 metros",
      "Velocidad": "Hasta 10 Gbps",
      "Frecuencia": "600 MHz",
      "Blindaje": "SSTP (Doble blindaje)",
      "Diseño": "Cable plano"
    },
    rating: 4.5,
    reviews: 678
  },
  {
    id: 12,
    name: "Powerline Adapter AV2000",
    price: 89.99,
    category: "accesorios",
    brand: "TP-Link",
    stock: 45,
    image: "https://images.unsplash.com/photo-1577375729078-820d5283031c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMGFjY2Vzc29yaWVzfGVufDF8fHx8MTc1OTk1NTc4MXww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Kit de adaptadores Powerline para extender la red a través del cableado eléctrico.",
    specifications: {
      "Velocidad": "Hasta 2000 Mbps",
      "Puertos": "2 puertos Gigabit por adaptador",
      "Alcance": "Hasta 300 metros",
      "Plug and Play": "Sí",
      "Encriptación": "AES de 128 bits",
      "Kit": "2 adaptadores incluidos"
    },
    rating: 4.4,
    reviews: 334
  }
];

export const categories = [
  { id: "routers", name: "Routers", icon: "📡" },
  { id: "switches", name: "Switches", icon: "🔀" },
  { id: "cables", name: "Cables", icon: "🔌" },
  { id: "accesorios", name: "Accesorios", icon: "🎧" }
];

export const brands = ["TP-Link", "ASUS", "Netgear", "Cisco", "AmazonBasics", "Monoprice", "StarTech", "DbillionDa"];
