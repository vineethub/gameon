import { Star, Quote } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const testimonials = [
  {
    name: "Maria Rodriguez",
    company: "Bella's Boutique",
    role: "Owner",
    content:
      "BusinessFlow Pro transformed how we manage our retail operations. The POS system is incredibly intuitive, and the inventory tracking has saved us countless hours. Our sales have increased 40% since implementation.",
    rating: 5,
    image: "/placeholder.svg?height=80&width=80&text=MR",
    industry: "Retail",
  },
  {
    name: "James Chen",
    company: "TechStart Solutions",
    role: "CEO",
    content:
      "The HRM module streamlined our entire hiring and payroll process. What used to take days now takes hours. The customer support team is exceptional - they're always there when we need them.",
    rating: 5,
    image: "/placeholder.svg?height=80&width=80&text=JC",
    industry: "Technology",
  },
  {
    name: "Sarah Johnson",
    company: "Wellness Spa Chain",
    role: "Operations Manager",
    content:
      "Managing multiple locations was a nightmare before BusinessFlow Pro. Now we have real-time visibility across all our spas. The appointment scheduling system has reduced no-shows by 60%.",
    rating: 5,
    image: "/placeholder.svg?height=80&width=80&text=SJ",
    industry: "Healthcare & Wellness",
  },
  {
    name: "David Thompson",
    company: "Thompson's Hardware",
    role: "Store Manager",
    content:
      "As a family business, we needed something reliable and easy to use. BusinessFlow Pro delivered exactly that. The learning curve was minimal, and the results were immediate.",
    rating: 5,
    image: "/placeholder.svg?height=80&width=80&text=DT",
    industry: "Hardware & Tools",
  },
]

const clientLogos = [
  { name: "Retail Plus", logo: "/placeholder.svg?height=60&width=140&text=Retail+Plus" },
  { name: "ServicePro", logo: "/placeholder.svg?height=60&width=140&text=ServicePro" },
  { name: "QuickMart", logo: "/placeholder.svg?height=60&width=140&text=QuickMart" },
  { name: "HealthFirst", logo: "/placeholder.svg?height=60&width=140&text=HealthFirst" },
  { name: "TechFlow", logo: "/placeholder.svg?height=60&width=140&text=TechFlow" },
  { name: "GrowthCorp", logo: "/placeholder.svg?height=60&width=140&text=GrowthCorp" },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-blue-100 to-teal-100 rounded-full opacity-30 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-teal-100 to-yellow-100 rounded-full opacity-30 blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-100 to-teal-100 rounded-full text-blue-700 text-sm font-medium mb-6">
            <Star className="w-4 h-4 mr-2" />
            Success Stories
          </div>

          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Businesses Love
            <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
              {" "}
              Our Platform
            </span>
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Join thousands of successful businesses that have transformed their operations with BusinessFlow Pro.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="group border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 bg-white/90 backdrop-blur-sm"
            >
              <CardContent className="p-8">
                {/* Quote Icon and Rating */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-teal-500 rounded-full flex items-center justify-center">
                    <Quote className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>

                {/* Testimonial Content */}
                <p className="text-gray-700 mb-8 text-lg leading-relaxed italic">"{testimonial.content}"</p>

                {/* Author Info */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <img
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      className="w-14 h-14 rounded-full mr-4 border-2 border-blue-100"
                    />
                    <div>
                      <h4 className="font-bold text-gray-900 text-lg">{testimonial.name}</h4>
                      <p className="text-gray-600">{testimonial.role}</p>
                      <p className="text-blue-600 font-medium">{testimonial.company}</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="inline-block bg-gradient-to-r from-blue-100 to-teal-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                      {testimonial.industry}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Client Logos */}
        <div className="text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-12">Trusted by Leading Businesses</h3>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {clientLogos.map((client, index) => (
              <div key={index} className="flex items-center justify-center group">
                <img
                  src={client.logo || "/placeholder.svg"}
                  alt={client.name}
                  className="max-h-12 w-auto opacity-40 hover:opacity-80 transition-all duration-300 filter grayscale hover:grayscale-0 group-hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
