import { useState } from 'react';

export default function FAQ() {
  const [openQuestion, setOpenQuestion] = useState(null);

  const faqs = [
    {
      question: "كم يستغرق تركيب النظام الذكي؟",
      answer: "عادة ما يستغرق التركيب من 4-8 ساعات حسب حجم المنزل وعدد الأجهزة. فريقنا المختص يقوم بالتركيب والاختبار الكامل."
    },
    {
      question: "هل يمكنني التحكم في النظام عن بُعد؟",
      answer: "نعم، يمكنك التحكم في جميع أجهزة منزلك الذكية من أي مكان في العالم عبر تطبيق الهاتف أو الموقع الإلكتروني."
    },
    {
      question: "ما هي الضمانات المقدمة؟",
      answer: "نقدم ضمان شامل يتراوح من سنة إلى 3 سنوات حسب الخطة المختارة، بالإضافة إلى دعم فني مجاني طوال فترة الضمان."
    },
    {
      question: "هل النظام آمن من الاختراق؟",
      answer: "نستخدم أحدث تقنيات التشفير والأمان. جميع البيانات محمية بتشفير عسكري المستوى ونحدث الأمان باستمرار."
    },
    {
      question: "هل يمكن إضافة أجهزة جديدة لاحقاً؟",
      answer: "بالطبع! النظام قابل للتوسع بسهولة. يمكنك إضافة أجهزة جديدة في أي وقت دون الحاجة لإعادة تركيب النظام."
    },
    {
      question: "ماذا يحدث في حالة انقطاع الإنترنت؟",
      answer: "النظام يعمل محلياً أيضاً. الوظائف الأساسية مثل الإضاءة والتكييف تستمر في العمل حتى لو انقطع الإنترنت."
    },
    {
      question: "هل يدعم النظام التحكم الصوتي؟",
      answer: "نعم، النظام متوافق مع جميع مساعدات الصوت الشهيرة ويدعم الأوامر الصوتية باللغة العربية والإنجليزية."
    },
    {
      question: "كم يوفر النظام من فاتورة الكهرباء؟",
      answer: "في المتوسط، يوفر النظام 25-40% من استهلاك الطاقة من خلال الأتمتة الذكية وتحسين استخدام الأجهزة."
    }
  ];

  const toggleQuestion = (index) => {
    setOpenQuestion(openQuestion === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="container mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
            الأسئلة الشائعة
          </h2>
          <p className="text-xl text-neutral-700 max-w-3xl mx-auto">
            إجابات على أكثر الأسئلة شيوعاً حول أنظمة المنزل الذكي
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="card-shape bg-neutral-50 border border-neutral-200 overflow-hidden"
              >
                <button
                  onClick={() => toggleQuestion(index)}
                  className="w-full px-6 py-6 text-right flex items-center justify-between hover:bg-neutral-100 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                      openQuestion === index 
                        ? 'bg-amber-400 text-white' 
                        : 'bg-neutral-300 text-neutral-600'
                    }`}>
                      <span className="font-bold text-sm">{index + 1}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-neutral-900">
                      {faq.question}
                    </h3>
                  </div>
                  
                  <svg
                    className={`w-6 h-6 text-neutral-600 transition-transform ${
                      openQuestion === index ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                <div className={`transition-all duration-300 overflow-hidden ${
                  openQuestion === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  <div className="px-6 pb-6">
                    <div className="bg-white p-6 rounded-lg border-r-4 border-amber-400">
                      <p className="text-neutral-700 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <div className="bg-gradient-to-r from-amber-400 to-orange-500 p-8 rounded-2xl text-white">
              <h3 className="text-2xl font-bold mb-4">
                لم تجد إجابة لسؤالك؟
              </h3>
              <p className="mb-6 opacity-90">
                فريق الدعم الفني متاح 24/7 للإجابة على جميع استفساراتك
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-white text-amber-500 px-6 py-3 rounded-lg font-semibold hover:bg-neutral-100 transition-colors">
                  تواصل معنا
                </button>
                <button className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-amber-500 transition-colors">
                  اتصل بنا
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
