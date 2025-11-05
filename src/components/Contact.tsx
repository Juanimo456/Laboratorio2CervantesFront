import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { ArrowLeft, Mail, Phone, MapPin, Clock } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface ContactProps {
  onBack: () => void;
}

export function Contact({ onBack }: ContactProps) {
  return (
    <div className="container mx-auto px-4 py-8">
      <Button variant="ghost" onClick={onBack} className="mb-6">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Volver
      </Button>

      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="mb-4">Contáctanos</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            ¿Tienes alguna pregunta o necesitas ayuda? Estamos aquí para asistirte.
            Completa el formulario o utiliza nuestros canales de contacto.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <h3 className="mb-2">Email</h3>
              <p className="text-sm text-muted-foreground mb-2">
                Escríbenos a:
              </p>
              <p className="text-primary">soporte@netshop.com</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <h3 className="mb-2">Teléfono</h3>
              <p className="text-sm text-muted-foreground mb-2">
                Llámanos al:
              </p>
              <p className="text-primary">+34 900 123 456</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <h3 className="mb-2">Horario</h3>
              <p className="text-sm text-muted-foreground mb-2">
                Lun - Vie: 9:00 - 18:00
              </p>
              <p className="text-sm text-muted-foreground">
                Sáb: 10:00 - 14:00
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Formulario */}
          <Card>
            <CardContent className="p-6">
              <h2 className="mb-6">Envíanos un mensaje</h2>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="contactName">Nombre</Label>
                    <Input id="contactName" placeholder="Tu nombre" />
                  </div>
                  <div>
                    <Label htmlFor="contactEmail">Email</Label>
                    <Input id="contactEmail" type="email" placeholder="tu@email.com" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="contactPhone">Teléfono (opcional)</Label>
                  <Input id="contactPhone" placeholder="+34 600 000 000" />
                </div>
                <div>
                  <Label htmlFor="contactSubject">Asunto</Label>
                  <Input id="contactSubject" placeholder="¿En qué podemos ayudarte?" />
                </div>
                <div>
                  <Label htmlFor="contactMessage">Mensaje</Label>
                  <Textarea
                    id="contactMessage"
                    placeholder="Escribe tu mensaje aquí..."
                    rows={6}
                  />
                </div>
                <Button className="w-full" size="lg">
                  Enviar mensaje
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Información adicional */}
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="mb-4">Nuestra Oficina</h3>
                <div className="flex items-start gap-3 mb-4">
                  <MapPin className="w-5 h-5 text-primary shrink-0 mt-1" />
                  <div>
                    <p>NetShop Headquarters</p>
                    <p className="text-sm text-muted-foreground">
                      Paseo de la Castellana 100<br />
                      28046 Madrid, España
                    </p>
                  </div>
                </div>
                <div className="aspect-video rounded-lg overflow-hidden bg-secondary/30">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1709715357479-591f9971fb05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b21lciUyMHN1cHBvcnR8ZW58MXx8fHwxNzU5OTIwOTQyfDA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Oficina"
                    className="w-full h-full object-cover"
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="mb-4">Preguntas Frecuentes</h3>
                <div className="space-y-3">
                  <div>
                    <h4 className="mb-1">¿Cuál es el tiempo de entrega?</h4>
                    <p className="text-sm text-muted-foreground">
                      El tiempo de entrega estándar es de 3-5 días hábiles.
                    </p>
                  </div>
                  <div>
                    <h4 className="mb-1">¿Ofrecen garantía?</h4>
                    <p className="text-sm text-muted-foreground">
                      Todos nuestros productos tienen garantía de 2 años.
                    </p>
                  </div>
                  <div>
                    <h4 className="mb-1">¿Puedo devolver un producto?</h4>
                    <p className="text-sm text-muted-foreground">
                      Sí, tienes 30 días para devolver cualquier producto.
                    </p>
                  </div>
                </div>
                <Button variant="outline" className="w-full mt-4">
                  Ver todas las preguntas
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
