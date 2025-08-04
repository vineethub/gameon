import { Smartphone, Globe, Database, Cog, Palette, BarChart } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const services = [
  {
    icon: Globe,
    title: "Web Applications",
    description: "Modern, responsive web applications built with React, Next.js, and cutting-edge technologies.",
    features: ["Progressive Web Apps", "E-commerce Platforms", "SaaS Solutions", "API Development"],
    price: "Starting at $15,000",
    popular: false,
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    description: "Native and cross-platform mobile apps that deliver exceptional user experiences.",
    features: ["iOS & Android Apps", "React Native", "Flutter Development", "App Store Optimization"],
    price: "Starting at $25,000",
    popular: true,
  },
  {
    icon: Database,
    title: "Data & Analytics",
    description: "Transform your data into actionable insights with advanced analytics and AI solutions.",
    features: ["Business Intelligence", "Machine Learning", "Data Visualization", "Predictive Analytics"],
    price: "Starting at $20,000",
    popular: false,
  },
  {
    icon: Cog,
    title: "DevOps & Cloud",
    description: "Scalable cloud infrastructure and DevOps solutions for modern applications.",
    features: ["AWS/Azure Setup", "CI/CD Pipelines", "Container Orchestration", "Monitoring & Logging"],
    price: "Starting at $10,000",
    popular: false,
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Beautiful, intuitive designs that convert visitors into customers.",
    features: ["User Research", "Wireframing", "Prototyping", "Design Systems"],
    price: "Starting at $8,000",
    popular: false,
  },
  {
    icon: BarChart,
    title: "Digital Strategy",
    description: "Comprehensive digital transformation consulting and strategy development.",
    features: ["Technology Audit", "Roadmap Planning", "Process Optimization", "Change Management"],
    price: "Starting at $12,000",
    popular: false,
  },
]

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:60px_60px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-cyan-100 to-blue-100 rounded-full text-blue-700 text-sm font-medium mb-6">
            <Cog className="w-4 h-4 mr-2" />
            Our Services
          </div>

          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Solutions Tailored to
            <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
              {" "}
              Your Vision
            </span>
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From concept to deployment, we offer comprehensive services to bring your digital ideas to life with
            precision and innovation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className={`group relative border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-white/90 backdrop-blur-sm overflow-hidden ${
                service.popular ? "ring-2 ring-cyan-500 ring-opacity-50" : ""
              }`}
            >
              {service.popular && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-4 py-1 text-sm font-semibold rounded-bl-lg">
                  Most Popular
                </div>
              )}

              <CardHeader className="pb-4">
                <div
                  className={`w-16 h-16 bg-gradient-to-br ${
                    service.popular ? "from-cyan-500 to-blue-600" : "from-blue-500 to-cyan-500"
                  } rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <service.icon className="h-8 w-8 text-white" />
                </div>

                <CardTitle className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {service.title}
                </CardTitle>
              </CardHeader>

              <CardContent className="pt-0">
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>

                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full mr-3 flex-shrink-0"></div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="border-t border-gray-100 pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-gray-900">{service.price}</span>
                  </div>

                  <Button
                    className={`w-full ${
                      service.popular
                        ? "bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700"
                        : "bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600"
                    } text-white font-semibold py-3 rounded-lg transition-all duration-300 transform hover:scale-105`}
                  >
                    Get Started
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
