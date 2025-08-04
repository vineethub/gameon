import { Shield, Zap, Smartphone, Cloud, Headphones, TrendingUp } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const features = [
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-level encryption and security protocols to protect your business data and customer information.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Optimized performance ensures your business operations run smoothly without delays or downtime.",
  },
  {
    icon: Smartphone,
    title: "Mobile Ready",
    description: "Access your business tools anywhere with our responsive design and dedicated mobile apps.",
  },
  {
    icon: Cloud,
    title: "Cloud-Based",
    description: "Secure cloud infrastructure with automatic backups and seamless updates across all devices.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Expert support team available around the clock to help you succeed and resolve any issues.",
  },
  {
    icon: TrendingUp,
    title: "Scalable Growth",
    description: "Start small and grow big. Our platform scales with your business without compromising performance.",
  },
]

export default function Features() {
  return (
    <section id="features" className="py-24 bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 right-10 w-64 h-64 bg-gradient-to-br from-blue-100 to-teal-100 rounded-full opacity-50 blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-gradient-to-br from-teal-100 to-yellow-100 rounded-full opacity-50 blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-teal-100 to-blue-100 rounded-full text-blue-700 text-sm font-medium mb-6">
            <Zap className="w-4 h-4 mr-2" />
            Why Choose BusinessFlow Pro
          </div>

          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Built for Modern
            <span className="bg-gradient-to-r from-teal-500 to-blue-600 bg-clip-text text-transparent">
              {" "}
              Businesses
            </span>
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our platform combines cutting-edge technology with intuitive design to deliver solutions that actually work
            for real businesses.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-white/80 backdrop-blur-sm"
            >
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="h-8 w-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">
                  {feature.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">{feature.description}</p>

                {/* Hover Effect Line */}
                <div className="w-0 h-1 bg-gradient-to-r from-blue-500 to-teal-500 mt-6 mx-auto group-hover:w-full transition-all duration-500"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
