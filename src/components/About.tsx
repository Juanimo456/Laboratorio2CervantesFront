import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { ArrowLeft, Target, Eye, Award, Users } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface AboutProps {
  onBack: () => void;
}

export function About({ onBack }: AboutProps) {
  return (
    <div className="container mx-auto px-4 py-8">
      <Button variant="ghost" onClick={onBack} className="mb-6">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Volver
      </Button>

      <div className="max-w-4xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="mb-4">Sobre NetShop</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Líderes en equipos de red y conectividad desde 2010
          </p>
        </div>

        {/* Imagen principal */}
        <div className="aspect-video rounded-lg overflow-hidden mb-12 bg-secondary/30">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwd29ya3NwYWNlJTIwYmFubmVyfGVufDF8fHx8MTc1OTk1NTc4MXww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Oficina NetShop"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Nuestra Historia */}
        <Card className="mb-12">
          <CardContent className="p-8">
            <h2 className="mb-4">Nuestra Historia</h2>
            <p className="text-muted-foreground mb-4">
              NetShop nació en 2010 con una visión clara: hacer que la tecnología de redes
              sea accesible para todos, desde pequeñas empresas hasta grandes corporaciones.
              Lo que comenzó como un pequeño distribuidor de equipos de red ha crecido hasta
              convertirse en uno de los principales proveedores de soluciones de conectividad
              en España.
            </p>
            <p className="text-muted-foreground mb-4">
              A lo largo de los años, hemos establecido alianzas estratégicas con las marcas
              más prestigiosas del sector, incluyendo Cisco, TP-Link, Netgear y ASUS,
              garantizando que nuestros clientes tengan acceso a los productos de la más alta
              calidad.
            </p>
            <p className="text-muted-foreground">
              Hoy en día, servimos a más de 10,000 clientes satisfechos y continuamos
              expandiendo nuestro catálogo para incluir las últimas innovaciones en
              tecnología de redes.
            </p>
          </CardContent>
        </Card>

        {/* Misión y Visión */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <Card>
            <CardContent className="p-6">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <h3 className="mb-3">Nuestra Misión</h3>
              <p className="text-muted-foreground">
                Proporcionar soluciones de conectividad de alta calidad que impulsen el
                éxito de nuestros clientes, ofreciendo productos innovadores, soporte
                técnico excepcional y precios competitivos.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Eye className="w-6 h-6 text-primary" />
              </div>
              <h3 className="mb-3">Nuestra Visión</h3>
              <p className="text-muted-foreground">
                Ser el referente europeo en distribución de equipos de red, reconocidos
                por nuestra excelencia en servicio al cliente, innovación constante y
                compromiso con la sostenibilidad.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Valores */}
        <Card className="mb-12">
          <CardContent className="p-8">
            <h2 className="mb-6 text-center">Nuestros Valores</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <h4 className="mb-2">Calidad</h4>
                <p className="text-sm text-muted-foreground">
                  Solo trabajamos con las mejores marcas y productos certificados
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <h4 className="mb-2">Servicio</h4>
                <p className="text-sm text-muted-foreground">
                  Soporte técnico dedicado y atención personalizada
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <h4 className="mb-2">Innovación</h4>
                <p className="text-sm text-muted-foreground">
                  Siempre a la vanguardia de las últimas tecnologías
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Estadísticas */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="text-center">
            <p className="text-4xl mb-2">15+</p>
            <p className="text-sm text-muted-foreground">Años de experiencia</p>
          </div>
          <div className="text-center">
            <p className="text-4xl mb-2">10K+</p>
            <p className="text-sm text-muted-foreground">Clientes satisfechos</p>
          </div>
          <div className="text-center">
            <p className="text-4xl mb-2">500+</p>
            <p className="text-sm text-muted-foreground">Productos en catálogo</p>
          </div>
          <div className="text-center">
            <p className="text-4xl mb-2">24/7</p>
            <p className="text-sm text-muted-foreground">Soporte técnico</p>
          </div>
        </div>

        {/* Call to Action */}
        <Card>
          <CardContent className="p-8 text-center">
            <h2 className="mb-4">¿Listo para mejorar tu red?</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Descubre nuestra amplia gama de productos y encuentra la solución perfecta
              para tus necesidades de conectividad.
            </p>
            <div className="flex gap-4 justify-center">
              <Button size="lg" onClick={onBack}>
                Ver productos
              </Button>
              <Button variant="outline" size="lg">
                Contactar con ventas
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
