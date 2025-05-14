import { Check } from "lucide-react"

const data = [
  {
    title: "Expert Career Advisors",
    description: "Access to certified career counsellors with extensive industry experience",
  },
  {
    title: "Personalized Approach",
    description: "Tailored guidance based on your skills, interests, and career aspirations",
  },
  {
    title: "Comprehensive Assessment",
    description: "In-depth evaluation of your strengths, weaknesses, and career compatibility",
  },
]

const WhyChooseCounselling = () => {
  return (
    <div className="px-8 md:px-12 py-12">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        {/* image section */}
        <div className="relative md:order-2 w-full md:w-1/2">
          <img
            src="/career-counselling/whychooseus.jpg"
            alt="Career Counselling"
            className="w-full rounded-xl"
          />
          <div className="absolute -bottom-8 -right-4 bg-primary text-white font-merriweather min-h-[73px] w-[121px] rounded-xl p-3 shadow-lg">
            <h1 className="text-2xl">95%</h1>
            <p className="text-xs">Client Satisfaction Rate</p>
          </div>
        </div>

        {/* text content */}
        <div className="w-full md:w-1/2">
          <h1 className="text-secondary font-montserrat font-semibold text-4xl border-l-4 border-primary pl-3">
            Why Choose Our Career Counselling?
          </h1>
          <p className="text-[#353535] text-sm mt-3">
            Our career counselling service is designed to help you navigate your professional journey with confidence. We combine industry expertise, personalized guidance, and data-driven insights to help you make informed career decisions.
          </p>

          <div className="mt-5 space-y-5">
            {data.map((item, index) => (
              <div key={index} className="flex gap-2">
                <Check color="#FB5607" />
                <div>
                  <p className="font-semibold">{item.title}</p>
                  <p className="text-lighttext">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default WhyChooseCounselling
