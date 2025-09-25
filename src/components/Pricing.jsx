export default function Pricing() {
  const plans = [
    {
      name: "الأساسي",
      price: "299",
      period: "شهرياً",
      description: "مثالي للشقق الصغيرة",
      features: [
        "5 أجهزة ذكية",
        "تطبيق الهاتف",
        "تحكم صوتي أساسي",
        "دعم فني 24/7",
        "ضمان سنة واحدة"
      ],
      popular: false,
      color: "from-gray-400 to-gray-600"
    },
    {
      name: "المتقدم",
      price: "599",
      period: "شهرياً",
      description: "الأفضل للمنازل المتوسطة",
      features: [
        "15 جهاز ذكي",
        "تطبيق متقدم",
        "تحكم صوتي كامل",
        "أتمتة ذكية",
        "تحليلات الطاقة",
        "دعم أولوية",
        "ضمان سنتين"
      ],
      popular: true,
      color: "from-amber-400 to-orange-500"
    },
    {
      name: "الاحترافي",
      price: "999",
      period: "شهرياً",
      description: "للفلل والمنازل الكبيرة",
      features: [
        "أجهزة غير محدودة",
        "تطبيق احترافي",
        "ذكاء اصطناعي متقدم",
        "أمان متقدم",
        "تحكم عن بُعد",
        "تركيب مجاني",
        "دعم مخصص",
        "ضمان 3 سنوات"
      ],
      popular: false,
      color: "from-purple-500 to-indigo-600"
    }
  ];

  return (
    <section id="pricing" className="py-20 bg-neutral-50">
      <div className="container mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
            خطط التسعير
          </h2>
          <p className="text-xl text-neutral-700 max-w-3xl mx-auto">
            اختر الخطة المناسبة لمنزلك واحتياجاتك
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`card-shape bg-white p-8 relative transform transition-all duration-300 hover:scale-105 ${
                plan.popular ? 'ring-4 ring-amber-400 ring-opacity-50' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-amber-400 to-orange-500 text-white px-6 py-2 rounded-full text-sm font-bold">
                    الأكثر شعبية
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <div className={`w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r ${plan.color} flex items-center justify-center`}>
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2V7zm0 0V5a2 2 0 012-2h6l2 2h6a2 2 0 012 2v2M7 13h10l-4-8H7l4 8z" />
                  </svg>
                </div>
                
                <h3 className="text-2xl font-bold text-neutral-900 mb-2">
                  {plan.name}
                </h3>
                
                <p className="text-neutral-600 mb-4">
                  {plan.description}
                </p>
                
                <div className="mb-6">
                  <span className="text-4xl font-bold text-neutral-900">
                    {plan.price}
                  </span>
                  <span className="text-neutral-600 mr-2">
                    ر.س / {plan.period}
                  </span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-neutral-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 px-6 rounded-lg font-semibold transition-all duration-300 hover:scale-105 ${
                plan.popular
                  ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white hover:from-amber-500 hover:to-orange-600'
                  : 'bg-neutral-100 text-neutral-900 hover:bg-neutral-200'
              }`}>
                اختر هذه الخطة
              </button>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-neutral-600 mb-4">
            هل تحتاج خطة مخصصة؟
          </p>
          <button className="button-shape bg-neutral-900 text-white px-8 py-3 hover:bg-neutral-800 transition-colors">
            تواصل معنا
          </button>
        </div>
      </div>
    </section>
  );
}
