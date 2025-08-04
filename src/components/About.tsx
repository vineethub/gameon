import { Target, Heart, Lightbulb, Award } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const values = [
  {
    icon: Target,
    title: "Innovation First",
    description:
      "We constantly evolve our platform with the latest technology to keep your business ahead of the curve.",
  },
  {
    icon: Heart,
    title: "Customer Focused",
    description: "Your success is our mission. Every feature we build is designed with your business needs in mind.",
  },
  {
    icon: Lightbulb,
    title: "Ease of Use",
    description:
      "Complex business management made simple. Our intuitive design ensures anyone can use our tools effectively.",
  },
  {
    icon: Award,
    title: "Reliability",
    description: "Dependable solutions you can trust. We maintain 99.9% uptime so your business never stops running.",
  },
]

export default function About() {
  return (
    <section id="about" className="py-24 bg-gradient-to-br from-blue-50 to-teal-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(23,133,130,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(23,133,130,0.03)_1px,transparent_1px)] bg-[size:60px_60px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mission Statement */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-100 to-teal-100 rounded-full text-blue-700 text-sm font-medium mb-6">
            <Target className="w-4 h-4 mr-2" />
            Our Mission
          </div>

          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-8">
            Empowering Business
            <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent"> Success</span>
          </h2>

          <div className="max-w-4xl mx-auto">
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              At BusinessFlow Pro, we believe every business deserves access to powerful, easy-to-use software
              solutions. Our mission is to be your trusted technology partner, providing flexible tools that grow with
              your business and adapt to your unique needs.
            </p>

            <p className="text-lg text-gray-600 leading-relaxed">
              Whether you're a small retailer just starting out or an established enterprise managing multiple
              locations, our integrated platform provides the foundation for sustainable growth and operational
              excellence.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">What Sets Us Apart</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="text-center border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <CardContent className="pt-8 pb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <value.icon className="h-8 w-8 text-white" />
                  </div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-4">{value.title}</h4>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Vision Statement */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-xl border border-gray-100">
          <div className="text-center">
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Our Vision</h3>
            <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
              To become the world's most trusted business software platform, enabling millions of businesses to operate
              more efficiently, serve customers better, and achieve sustainable growth through innovative technology
              solutions.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
