import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "Happy Client",
    message:
      "Shreetaj Realtor helped me find the perfect home. Their service was exceptional and professional throughout!",
    avatar: "/professional-man-headshot.png",
    rating: 5,
    property: "Flat",
  },
  {
    name: "Priya Sharma",
    role: "Property Owner",
    message:
      "Quick, professional, and trustworthy. I would highly recommend them to anyone looking for quality service and results.",
    avatar: "/professional-woman-headshot.png",
    rating: 5,
    property: "Township",
  },
  {
    name: "Amit Patel",
    role: "Investor",
    message:
      "Best real estate service in the area. They understand the market perfectly and deliver exceptional results consistently.",
    avatar: "/professional-businessman-headshot.png",
    rating: 5,
    property: "Plot",
  },
]

export default function Testimonials() {
  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-semibold mb-4">
            💬 CLIENT TESTIMONIALS
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Don't just take our word for it. See what our satisfied clients have to say about their experience with us
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-500"

            >
              {/* Quote Icon */}
              <div className="w-12 h-12 bg-gradient-to-br from-primary/10 to-primary/5 rounded-full flex items-center justify-center mb-6">
                <Quote size={24} className="text-primary" />
              </div>

              {/* Rating Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Testimonial Message */}
              <p className="text-gray-600 text-lg leading-relaxed mb-8 italic">
                "{testimonial.message}"
              </p>

              {/* Author Info */}
              <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
                <div className="w-14 h-14 rounded-full overflow-hidden">
                  <img
                    src={testimonial.avatar || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-primary font-semibold">{testimonial.role}</p>
                  <p className="text-sm text-gray-500">Purchased: {testimonial.property}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>


    </section>
  )
}
