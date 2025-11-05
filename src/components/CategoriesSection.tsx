import { Card } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const categories = [
  {
    name: "Routers",
    icon: "📡",
    count: "120+ productos",
    image:
      "https://images.unsplash.com/photo-1750710583720-8b3bdd0f658a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXR3b3JrJTIwcm91dGVyJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NTk5NTU3Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    name: "Switches",
    icon: "🔀",
    count: "85+ productos",
    image:
      "https://images.unsplash.com/photo-1624965439943-09e0238644e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXR3b3JrJTIwc3dpdGNoJTIwZXF1aXBtZW50fGVufDF8fHx8MTc1OTk1NTc4MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    color: "from-purple-500/20 to-pink-500/20",
  },
  {
    name: "Cables",
    icon: "🔌",
    count: "200+ productos",
    image:
      "https://images.unsplash.com/photo-1681770678332-3a190df72091?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxldGhlcm5ldCUyMGNhYmxlcyUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzU5OTU1NzgxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    color: "from-green-500/20 to-emerald-500/20",
  },
  {
    name: "Accesorios",
    icon: "🎧",
    count: "150+ productos",
    image:
      "https://images.unsplash.com/photo-1577375729078-820d5283031c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMGFjY2Vzc29yaWVzfGVufDF8fHx8MTc1OTk1NTc4MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    color: "from-orange-500/20 to-red-500/20",
  },
];

export function CategoriesSection() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl mb-3">Explora Nuestras Categorías</h2>
          <p className="text-muted-foreground">
            Encuentra el equipo perfecto para tu infraestructura de red
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Card
              key={category.name}
              className="group cursor-pointer overflow-hidden border-2 hover:border-primary transition-all duration-300 hover:shadow-lg"
            >
              <div className="relative h-48 overflow-hidden">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${category.color} z-10`}
                />
                <ImageWithFallback
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 flex items-center justify-center z-20">
                  <span className="text-6xl">{category.icon}</span>
                </div>
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl mb-2">{category.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {category.count}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}