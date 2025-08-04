import { ShoppingCart, Users, Store, Package, Calendar, BarChart3 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const solutions = [
  {
    icon: ShoppingCart,
    title: "Point of Sale (POS)",
    description: "Complete POS system with inventory tracking, payment processing, and real-time analytics.",
    features: ["Multi-payment support", "Inventory management", "Sales reporting", "Customer management"],
    gradient: "from-blue-500 to-teal-500",
    popular: true,
  },
  {
    icon: Users,
    title: "Human Resource Management",
    description: "Streamline HR processes with employee management, payroll, and performance tracking.",
    features: ["Employee records", "Payroll automation", "Performance reviews", "Time tracking"],
    gradient: "from-teal-500 to-green-500",
    popular: false,
  },
  {
    icon: Store,
    title: "Store Management",
    description: "Comprehensive store operations management for single or multi-location businesses.",
    features: ["Multi-store support", "Staff scheduling", "Operations dashboard", "Compliance tracking"],
    gradient: "from-purple-500 to-blue-500",
    popular: false,
  },
  {
    icon: Package,
    title: "Inventory Tracking",
    description: "Advanced inventory management with real-time tracking, automated reordering, and analytics.",
    features: ["Real-time tracking", "Auto-reordering", "Supplier management", "Stock alerts"],
    gradient: "from-orange-500 to-red-500",
    popular: false,
  },
  {
    icon: Calendar,
    title: "Appointment Scheduling",
    description: "Professional scheduling system for service-based businesses with automated reminders.",
    features: ["Online booking", "Automated reminders", "Staff calendars", "Customer notifications"],
    gradient: "from-green-500 to-teal-500",
    popular: false,
  },
  {
    icon: BarChart3,
    title: "Business Analytics",
    description: "Comprehensive business intelligence with custom reports and performance insights.",
    features: ["Custom dashboards", "Performance metrics", "Trend analysis", "Export capabilities"],
    gradient: "from-indigo-500 to-purple-500",
    popular: false,
  },
]

export default function Solutions() {
  return (
    <section id="solutions" className="py-24 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(29,99,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(29,99,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-100 to-teal-100 rounded-full text-blue-700 text-sm font-medium mb-6">
            <Package className="w-4 h-4 mr-2" />
            Complete Business Solutions
          </div>

          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Everything Your Business
            <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
              {" "}
              Needs to Thrive
            </span>
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From point-of-sale to human resources, our integrated platform grows with your business. Choose individual
            solutions or combine them for maximum efficiency.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <Card
              key={index}
              className={`group relative border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-white/90 backdrop-blur-sm overflow-hidden ${
                solution.popular ? "ring-2 ring-blue-500 ring-opacity-50" : ""
              }`}
            >
              {solution.popular && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-blue-500 to-teal-500 text-white px-4 py-1 text-sm font-semibold rounded-bl-lg">
                  Most Popular
                </div>
              )}

              <CardHeader className="pb-4">
                <div
                  className={`w-16 h-16 bg-gradient-to-br ${solution.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <solution.icon className="h-8 w-8 text-white" />
                </div>

                <CardTitle className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {solution.title}
                </CardTitle>
              </CardHeader>

              <CardContent className="pt-0">
                <p className="text-gray-600 mb-6 leading-relaxed">{solution.description}</p>

                <ul className="space-y-3 mb-8">
                  {solution.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full mr-3 flex-shrink-0"></div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  className={`w-full ${
                    solution.popular
                      ? "bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600"
                      : "bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800"
                  } text-white font-semibold py-3 rounded-lg transition-all duration-300 transform hover:scale-105`}
                >
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Need a Custom Solution?</h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Our platform is designed to grow with your business. Add new modules as your needs evolve, or let us
              create a custom solution tailored specifically for your industry.
            </p>
            <Button className="bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              Discuss Custom Solutions
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
