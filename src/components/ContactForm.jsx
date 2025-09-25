import { useState } from 'react';
import useScrollAnimation from '../hooks/useScrollAnimation';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const [titleRef, titleVisible] = useScrollAnimation();
  const [imageRef, imageVisible] = useScrollAnimation({ threshold: 0.3 });
  const [formRef, formVisible] = useScrollAnimation({ threshold: 0.2 });

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }
    
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    
    // Reset success message after 3 seconds
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  if (isSubmitted) {
    return (
      <section id="contact" className="py-16 bg-gradient-to-br from-neutral-50 to-neutral-100">
        <div className="container mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left side - Image */}
            <div className="relative">
              <img
                src="/table.png"
                alt="Modern Smart Home Setup"
                className="w-full max-w-md mx-auto animate-slideInLeft transform hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-amber-400 rounded-full opacity-60 animate-bounce"></div>
              <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-orange-400 rounded-full opacity-50 animate-pulse"></div>
            </div>

            {/* Right side - Form */}
            <div className="space-y-8">
              <div className="text-center lg:text-left">
                <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
                  Get in Touch
                </h2>
                <p className="text-xl text-neutral-700 leading-relaxed">
                  Ready to transform your home? Contact us today and let's make your smart home dreams a reality.
                </p>
              </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="animate-fadeInUp">
                <img src="/lamp.png" alt="Smart Lamp" className="w-full max-w-md mx-auto" />
              </div>

              <form 
                onSubmit={handleSubmit}
                className="card-shape bg-white dark:bg-neutral-900 p-8 space-y-6 animate-slideInRight"
              >
                <div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    className={`input-shape w-full p-4 transition-colors ${
                      errors.name 
                        ? 'border-red-400 focus:border-red-500' 
                        : 'border-amber-400 focus:border-amber-500'
                    } focus:outline-none`}
                  />
                  {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                </div>
                
                <div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your Email"
                    className={`input-shape w-full p-4 transition-colors ${
                      errors.email 
                        ? 'border-red-400 focus:border-red-500' 
                        : 'border-amber-400 focus:border-amber-500'
                    } focus:outline-none`}
                  />
                  {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </div>
                
                <div>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="How can we help you with your smart home setup?"
                    rows="5"
                    className={`input-shape w-full p-4 resize-none transition-colors ${
                      errors.message 
                        ? 'border-red-400 focus:border-red-500' 
                        : 'border-amber-400 focus:border-amber-500'
                    } focus:outline-none`}
                  />
                  {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`button-shape py-4 px-8 text-white w-full transition-all duration-300 font-semibold ${
                    isSubmitting 
                      ? 'bg-gray-400 cursor-not-allowed' 
                      : 'bg-neutral-900 hover:bg-neutral-800 dark:bg-amber-500 dark:hover:bg-amber-600 hover:scale-105'
                  }`}
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Sending...
                    </div>
                  ) : (
                    'Send Message'
                  )}
                </button>
              </form>
            </div>
            <div className="text-center bg-green-100 border border-green-400 text-green-700 px-6 py-4 rounded-lg animate-fadeInUp">
              <div className="flex items-center justify-center gap-2 mb-2">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <h3 className="text-lg font-semibold">Message Sent Successfully!</h3>
              </div>
              <p>Thank you for contacting us. We'll get back to you soon.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
  }

  return (
    <section id="contact" className="py-16 bg-gradient-to-br from-neutral-50 to-neutral-100">
      <div className="container mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Image */}
          <div 
            ref={imageRef}
            className={`relative transition-all duration-1000 ${
              imageVisible 
                ? 'opacity-100 translate-x-0' 
                : 'opacity-0 -translate-x-10'
            }`}
          >
            <img
              src="/table.png"
              alt="Modern Smart Home Setup"
              className="w-full max-w-md mx-auto animate-slideInLeft transform hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-amber-400 rounded-full opacity-60 animate-bounce"></div>
            <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-orange-400 rounded-full opacity-50 animate-pulse"></div>
          </div>

          {/* Right side - Form */}
          <div className="space-y-8">
            <div 
              ref={titleRef}
              className={`text-center lg:text-left transition-all duration-1000 ${
                titleVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-10'
              }`}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
                Get in Touch
              </h2>
              <p className="text-xl text-neutral-700 leading-relaxed">
                Ready to transform your home? Contact us today and let's make your smart home dreams a reality.
              </p>
            </div>
          
            <form 
              ref={formRef}
              onSubmit={handleSubmit}
              className={`card-shape bg-white dark:bg-neutral-900 p-8 space-y-6 transition-all duration-1000 ${
                formVisible 
                  ? 'opacity-100 translate-x-0' 
                  : 'opacity-0 translate-x-10'
              }`}
            >
              <div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className={`input-shape w-full p-4 transition-colors ${
                    errors.name 
                      ? 'border-red-400 focus:border-red-500' 
                      : 'border-amber-400 focus:border-amber-500'
                  } focus:outline-none`}
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>
              
              <div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  className={`input-shape w-full p-4 transition-colors ${
                    errors.email 
                      ? 'border-red-400 focus:border-red-500' 
                      : 'border-amber-400 focus:border-amber-500'
                  } focus:outline-none`}
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
              </div>
              
              <div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can we help you with your smart home setup?"
                  rows="5"
                  className={`input-shape w-full p-4 resize-none transition-colors ${
                    errors.message 
                      ? 'border-red-400 focus:border-red-500' 
                      : 'border-amber-400 focus:border-amber-500'
                  } focus:outline-none`}
                />
                {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className={`button-shape py-4 px-8 text-white w-full transition-all duration-300 font-semibold ${
                  isSubmitting 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'bg-neutral-900 hover:bg-neutral-800 dark:bg-amber-500 dark:hover:bg-amber-600 hover:scale-105'
                }`}
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Sending...
                  </div>
                ) : (
                  'Send Message'
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
