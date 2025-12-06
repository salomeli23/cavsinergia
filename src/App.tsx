import { Phone, Mail, Globe, TrendingUp, FileCheck, Users, Scale, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentClientGroup, setCurrentClientGroup] = useState(0);

  const slides = [
    'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1920',
    'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1920',
    'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=1920',
    'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1920'
  ];

  const clients = [
    {
      name: 'COTECMAR',
      logo: '/captura_de_pantalla_2025-12-06_a_la(s)_10.45.38_a._m..png'
    },
    {
      name: 'COMWARE',
      logo: '/captura_de_pantalla_2025-12-06_a_la(s)_10.46.01_a._m..png'
    },
    {
      name: 'HGS',
      logo: '/captura_de_pantalla_2025-12-06_a_la(s)_10.46.21_a._m..png'
    },
    {
      name: 'NOVASOFT',
      logo: '/captura_de_pantalla_2025-12-06_a_la(s)_10.46.37_a._m..png'
    },
    {
      name: 'EVOCOM',
      logo: '/captura_de_pantalla_2025-12-06_a_la(s)_10.46.50_a._m..png'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  useEffect(() => {
    const clientTimer = setInterval(() => {
      setCurrentClientGroup((prev) => (prev + 1) % clients.length);
    }, 3000);
    return () => clearInterval(clientTimer);
  }, [clients.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextClientGroup = () => {
    setCurrentClientGroup((prev) => (prev + 1) % clients.length);
  };

  const prevClientGroup = () => {
    setCurrentClientGroup((prev) => (prev - 1 + clients.length) % clients.length);
  };

  const services = [
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Implementación Sistemas de Gestión",
      description: "Optimización de procesos empresariales con sistemas de gestión integrales"
    },
    {
      icon: <FileCheck className="w-8 h-8" />,
      title: "Auditorías Internas",
      description: "Evaluaciones exhaustivas para garantizar el cumplimiento y la eficiencia"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Capacitaciones",
      description: "Formación especializada para el desarrollo de su equipo de trabajo"
    },
    {
      icon: <Scale className="w-8 h-8" />,
      title: "Derecho Laboral y Comercial",
      description: "Asesoría legal experta en materia laboral y comercial"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <nav className="bg-white text-gray-800 py-4 px-6 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center">
            <img
              src="/captura_de_pantalla_2025-12-06_a_la(s)_10.19.30_a._m. copy.png"
              alt="CAV Sinergia Estratégica"
              className="h-16"
            />
          </div>
          <div className="hidden md:flex space-x-6">
            <a href="#servicios" className="hover:text-[#22c55e] transition-colors font-medium">Servicios</a>
            <a href="#nosotros" className="hover:text-[#22c55e] transition-colors font-medium">Nosotros</a>
            <a href="#clientes" className="hover:text-[#22c55e] transition-colors font-medium">Clientes</a>
            <a href="#contacto" className="hover:text-[#22c55e] transition-colors font-medium">Contacto</a>
          </div>
        </div>
      </nav>

      <section className="relative text-white py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/gssh.jpeg"
            alt="Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0a3d4d]/90 to-[#0d5266]/85"></div>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#22c55e] opacity-10 rounded-full -mr-48 -mt-48 z-10"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#22c55e] opacity-10 rounded-full -ml-36 -mb-36 z-10"></div>

        <div className="max-w-7xl mx-auto relative z-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-4">
                10 Años<br/>
                <span className="text-[#22c55e]">Comprometidos con la Excelencia</span>
              </h1>
              <div className="w-20 h-1 bg-[#22c55e] mb-6"></div>
              <p className="text-xl md:text-2xl mb-8 leading-relaxed">
                Soluciones integrales y eficientes en consultoría Empresarial
              </p>
              <p className="text-lg text-gray-200 mb-8">
                Nuestro conocimiento y experiencia puesta al servicio de su organización,
                gestionando soluciones innovadoras, confiables, eficientes, a su medida y
                competitivas en precio y tiempo.
              </p>
              <a
                href="#contacto"
                className="inline-block bg-[#22c55e] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#1ea34d] transition-colors shadow-lg"
              >
                Contáctenos
              </a>
            </div>
            <div className="hidden md:block">
              <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20">
                <div className="text-5xl font-bold text-[#22c55e] mb-4">Portafolio 2025</div>
                <p className="text-lg text-gray-200 mb-6">Conozca nuestros servicios y casos de éxito</p>
                <a
                  href="/presentación_cavse_2025.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 bg-[#22c55e] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#1ea34d] transition-colors shadow-lg"
                >
                  <FileCheck className="w-5 h-5" />
                  <span>Ver Portafolio</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="servicios" className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#0a3d4d] mb-4">Nuestros Servicios</h2>
            <div className="w-20 h-1 bg-[#22c55e] mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ofrecemos soluciones especializadas para impulsar el crecimiento y eficiencia de su empresa
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-t-4 border-[#22c55e]"
              >
                <div className="text-[#0a3d4d] mb-4">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-[#0a3d4d] mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="nosotros" className="py-20 px-6 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#0a3d4d] mb-4">¿Quiénes Somos?</h2>
            <div className="w-20 h-1 bg-[#22c55e] mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 relative overflow-hidden rounded-2xl shadow-2xl">
              <div className="relative h-[500px]">
                {slides.map((slide, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-1000 ${
                      index === currentSlide ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <img
                      src={slide}
                      alt={`Imagen corporativa ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}

                <button
                  onClick={prevSlide}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-all"
                  aria-label="Imagen anterior"
                >
                  <ChevronLeft className="w-6 h-6 text-[#0a3d4d]" />
                </button>

                <button
                  onClick={nextSlide}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-all"
                  aria-label="Siguiente imagen"
                >
                  <ChevronRight className="w-6 h-6 text-[#0a3d4d]" />
                </button>

                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                  {slides.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`w-3 h-3 rounded-full transition-all ${
                        index === currentSlide
                          ? 'bg-[#22c55e] w-8'
                          : 'bg-white/60 hover:bg-white/80'
                      }`}
                      aria-label={`Ir a imagen ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="order-1 md:order-2">
              <div className="bg-gradient-to-br from-[#0a3d4d] to-[#0d5266] p-10 rounded-2xl text-white shadow-2xl">
                <p className="text-lg leading-relaxed mb-6">
                  <span className="font-bold text-[#22c55e] text-2xl">CAVSE</span>, es una empresa colombiana
                  creada en el año <span className="font-semibold">2016</span> por expertos
                  ingenieros con más de <span className="font-semibold">20 años de experiencia</span> en sectores
                  industriales y de servicios, puesta ahora al servicio de las
                  organizaciones presentando soluciones:
                </p>
                <div className="space-y-3 text-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-[#22c55e] rounded-full flex-shrink-0"></div>
                    <p><span className="font-semibold">Innovadoras</span></p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-[#22c55e] rounded-full flex-shrink-0"></div>
                    <p><span className="font-semibold">Confiables</span></p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-[#22c55e] rounded-full flex-shrink-0"></div>
                    <p><span className="font-semibold">Eficientes</span></p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-[#22c55e] rounded-full flex-shrink-0"></div>
                    <p><span className="font-semibold">A su medida</span></p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-[#22c55e] rounded-full flex-shrink-0"></div>
                    <p><span className="font-semibold">Competitivas en precio y tiempo</span></p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="clientes" className="py-20 px-6 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#0a3d4d] mb-4">Nuestros Clientes</h2>
            <div className="w-20 h-1 bg-[#22c55e] mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Empresas líderes en diversos sectores confían en nuestras soluciones integrales
            </p>
          </div>

          <div className="relative">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-700 ease-out gap-6"
                style={{
                  transform: `translateX(calc(-${currentClientGroup * 100}% - ${currentClientGroup * 24}px))`
                }}
              >
                {clients.map((client, index) => (
                  <div
                    key={index}
                    className="flex-shrink-0 w-full md:w-1/2 lg:w-1/3"
                  >
                    <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center h-48 border border-gray-100">
                      <img
                        src={client.logo}
                        alt={client.name}
                        className="w-full h-auto object-contain max-h-40"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={prevClientGroup}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 bg-white hover:bg-gray-50 p-3 rounded-full shadow-lg transition-all z-10 group"
              aria-label="Desplazar hacia la izquierda"
            >
              <ChevronLeft className="w-6 h-6 text-[#0a3d4d] group-hover:text-[#22c55e]" />
            </button>

            <button
              onClick={nextClientGroup}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 bg-white hover:bg-gray-50 p-3 rounded-full shadow-lg transition-all z-10 group"
              aria-label="Desplazar hacia la derecha"
            >
              <ChevronRight className="w-6 h-6 text-[#0a3d4d] group-hover:text-[#22c55e]" />
            </button>

            <div className="flex justify-center mt-8 space-x-2">
              {clients.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentClientGroup(index)}
                  className={`transition-all ${
                    index === currentClientGroup
                      ? 'bg-[#22c55e] w-8 h-3'
                      : 'bg-gray-300 hover:bg-gray-400 w-3 h-3'
                  } rounded-full`}
                  aria-label={`Ir al cliente ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contacto" className="py-20 px-6 bg-[#0a3d4d] text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Contáctenos</h2>
            <div className="w-20 h-1 bg-[#22c55e] mx-auto mb-6"></div>
            <p className="text-xl text-gray-200">
              Estamos listos para ayudarle a impulsar su empresa
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-6 text-[#22c55e]">Diana Vargas Espinosa</h3>
                <p className="text-lg text-gray-200 mb-6">Directora Administrativa & Comercial</p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <Phone className="w-6 h-6 text-[#22c55e] flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold mb-1">Teléfono</p>
                    <a href="tel:3105569870" className="text-gray-200 hover:text-[#22c55e] transition-colors block">
                      310 556 9870
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Mail className="w-6 h-6 text-[#22c55e] flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold mb-1">Email</p>
                    <a
                      href="mailto:diana.vargas@cavsinergia.com"
                      className="text-gray-200 hover:text-[#22c55e] transition-colors"
                    >
                      diana.vargas@cavsinergia.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Globe className="w-6 h-6 text-[#22c55e] flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold mb-1">Sitio Web</p>
                    <a
                      href="https://www.cavsinergia.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-200 hover:text-[#22c55e] transition-colors"
                    >
                      www.cavsinergia.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20">
              <h3 className="text-2xl font-bold mb-6">Envíenos un mensaje</h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Nombre</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 focus:border-[#22c55e] focus:outline-none focus:ring-2 focus:ring-[#22c55e]/50 transition-all"
                    placeholder="Su nombre completo"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 focus:border-[#22c55e] focus:outline-none focus:ring-2 focus:ring-[#22c55e]/50 transition-all"
                    placeholder="correo@ejemplo.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Teléfono</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 focus:border-[#22c55e] focus:outline-none focus:ring-2 focus:ring-[#22c55e]/50 transition-all"
                    placeholder="Su número de teléfono"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Mensaje</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 focus:border-[#22c55e] focus:outline-none focus:ring-2 focus:ring-[#22c55e]/50 transition-all resize-none"
                    placeholder="¿En qué podemos ayudarle?"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#22c55e] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#1ea34d] transition-colors shadow-lg"
                >
                  Enviar Mensaje
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#08303d] text-white py-8 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-300">
            &copy; 2025 CAV Sinergia Estratégica SAS. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
