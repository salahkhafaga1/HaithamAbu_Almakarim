import { useState } from 'react';
import { Menu, X, Scale, Shield, Users, FileText, Phone, MapPin, Facebook, MessageCircle } from 'lucide-react';
import aboutPhoto from './photo/001.jpg';
import heroBg from './photo/002.jpg';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const openWhatsApp = () => {
    window.open('https://wa.me/201070335072?text=مرحباً، أود الحصول على استشارة قانونية', '_blank');
  };

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: 'Cairo, sans-serif' }}>
      {/* Header */}
      <header className="bg-slate-900 shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Scale className="h-8 w-8 text-yellow-500 ml-2" />
              <span className="text-white text-xl font-bold">المحامي هيثم أبوالمكارم</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8 space-x-reverse">
              <button onClick={() => scrollToSection('home')} className="text-white hover:text-yellow-500 transition-colors">الرئيسية</button>
              <button onClick={() => scrollToSection('about')} className="text-white hover:text-yellow-500 transition-colors">عني</button>
              <button onClick={() => scrollToSection('services')} className="text-white hover:text-yellow-500 transition-colors">الخدمات</button>
              <button onClick={() => scrollToSection('contact')} className="text-white hover:text-yellow-500 transition-colors">تواصل</button>
            </nav>

            <button
              onClick={() => scrollToSection('contact')}
              className="hidden md:block bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-semibold px-6 py-2 rounded-lg transition-colors"
            >
              احجز استشارة
            </button>

            {/* Mobile menu button */}
            <button
              className="md:hidden text-white"
              onClick={toggleMenu}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden">
              <div className="px-2 pt-2 pb-3 space-y-1 bg-slate-800">
                <button onClick={() => scrollToSection('home')} className="block px-3 py-2 text-white hover:text-yellow-500 transition-colors w-full text-right">الرئيسية</button>
                <button onClick={() => scrollToSection('about')} className="block px-3 py-2 text-white hover:text-yellow-500 transition-colors w-full text-right">عني</button>
                <button onClick={() => scrollToSection('services')} className="block px-3 py-2 text-white hover:text-yellow-500 transition-colors w-full text-right">الخدمات</button>
                <button onClick={() => scrollToSection('contact')} className="block px-3 py-2 text-white hover:text-yellow-500 transition-colors w-full text-right">تواصل</button>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="block w-full mt-4 bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-semibold px-6 py-2 rounded-lg transition-colors"
                >
                  احجز استشارة
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20 overflow-hidden bg-center bg-cover"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-500 to-transparent opacity-10"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-right">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                المحامي <span className="text-yellow-500">هيثم أبوالمكارم</span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 leading-relaxed text-blue-100">
                خدمات قانونية متكاملة أمام جميع المحاكم:<br />
                <span className="text-yellow-500">المدنية – الجنائية – العسكرية – مجلس الدولة – شئون الأسرة</span>
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button
                  onClick={openWhatsApp}
                  className="bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl"
                >
                  <MessageCircle className="w-5 h-5 ml-2" />
                  تواصل عبر واتساب
                </button>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-semibold px-8 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  احجز استشارة الآن
                </button>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="relative">
                <div className="w-80 h-80 mx-auto bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full opacity-20 absolute top-10 left-10"></div>
                <img
                  src="./photo/001.jpg"
                  alt="صورة المحامي"
                  className="relative z-10 mx-auto w-[420px] max-w-full object-contain drop-shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-yellow-500 mb-4">عن المحامي</h2>
            <div className="w-24 h-1 bg-yellow-500 mx-auto"></div>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-gray-700 leading-relaxed">
                الأستاذ هيثم أبوالمكارم يقدم استشارات قانونية شاملة وتمثيل قضائي أمام مختلف المحاكم.
                رسالته هي الدفاع عن حقوق موكليه وتقديم حلول قانونية عادلة وفعالة.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                بخبرة واسعة في مختلف فروع القانون، يضمن الأستاذ هيثم تقديم أفضل الخدمات القانونية
                والمشورة المهنية لعملائه، مع الحرص على تحقيق أفضل النتائج الممكنة.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center bg-gray-100 px-4 py-2 rounded-lg">
                  <Shield className="w-5 h-5 text-slate-900 ml-2" />
                  <span className="text-slate-900 font-semibold">خبرة واسعة</span>
                </div>
                <div className="flex items-center bg-yellow-50 px-4 py-2 rounded-lg">
                  <Scale className="w-5 h-5 text-yellow-600 ml-2" />
                  <span className="text-yellow-600 font-semibold">عدالة ونزاهة</span>
                </div>
                <div className="flex items-center bg-gray-100 px-4 py-2 rounded-lg">
                  <Users className="w-5 h-5 text-slate-900 ml-2" />
                  <span className="text-slate-900 font-semibold">ثقة العملاء</span>
                </div>
              </div>
            </div>
            <div className="text-center space-y-6">
              <div className="mx-auto w-64 sm:w-72 md:w-80 rounded-2xl overflow-hidden ring-4 ring-yellow-500 shadow-2xl">
                <img src={aboutPhoto} alt="صورة المحامي" className="w-full h-full object-cover object-top" />
              </div>
              <div className="bg-slate-900 p-8 rounded-xl shadow-xl">
                <Scale className="w-32 h-32 text-yellow-500 mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-white mb-4">رسالتنا</h3>
                <p className="text-white leading-relaxed">
                  تقديم خدمات قانونية متميزة تحقق العدالة وتحمي حقوق موكلينا
                  بأعلى معايير المهنية والنزاهة
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-yellow-500 mb-4">الخدمات القانونية</h2>
            <div className="w-24 h-1 bg-yellow-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              نقدم مجموعة شاملة من الخدمات القانونية المتخصصة لتلبية احتياجاتكم القانونية
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border-r-4 border-yellow-500">
              <Scale className="w-12 h-12 text-yellow-500 mb-4" />
              <h3 className="text-xl font-bold text-yellow-500 mb-3">القضايا المدنية</h3>
              <p className="text-gray-700">التعويضات، المنازعات، العقود والقضايا التجارية</p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border-r-4 border-yellow-500">
              <Shield className="w-12 h-12 text-yellow-500 mb-4" />
              <h3 className="text-xl font-bold text-yellow-500 mb-3">القضايا الجنائية</h3>
              <p className="text-gray-700">الدفاع أمام محاكم الجنايات والجنح والمخالفات</p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border-r-4 border-yellow-500">
              <Shield className="w-12 h-12 text-yellow-500 mb-4" />
              <h3 className="text-xl font-bold text-yellow-500 mb-3">القضايا العسكرية</h3>
              <p className="text-gray-700">التمثيل القانوني أمام المحاكم العسكرية</p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border-r-4 border-yellow-500">
              <FileText className="w-12 h-12 text-yellow-500 mb-4" />
              <h3 className="text-xl font-bold text-yellow-500 mb-3">مجلس الدولة</h3>
              <p className="text-gray-700">الطعون والمنازعات الإدارية والقضايا الضريبية</p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border-r-4 border-yellow-500">
              <Users className="w-12 h-12 text-yellow-500 mb-4" />
              <h3 className="text-xl font-bold text-yellow-500 mb-3">شئون الأسرة</h3>
              <p className="text-gray-700">الطلاق، النفقة، الحضانة، الميراث والقضايا الأسرية</p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border-r-4 border-yellow-500">
              <MessageCircle className="w-12 h-12 text-yellow-500 mb-4" />
              <h3 className="text-xl font-bold text-yellow-500 mb-3">الاستشارات القانونية</h3>
              <p className="text-gray-700">استشارات شاملة للأفراد والشركات والمؤسسات</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-yellow-500 mb-4">آراء العملاء</h2>
            <div className="w-24 h-1 bg-yellow-500 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-8 rounded-xl shadow-lg">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-500">
                  {'★'.repeat(5)}
                </div>
              </div>
              <p className="text-gray-700 mb-4 text-lg leading-relaxed">
                "خدمة ممتازة واهتمام كبير بالقضية. الأستاذ هيثم محامي محترف ومتمكن من عمله"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-slate-900" />
                </div>
                <div className="mr-4">
                  <h4 className="font-semibold text-slate-900">أحمد محمد</h4>
                  <p className="text-gray-600 text-sm">عميل سابق</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl shadow-lg">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-500">
                  {'★'.repeat(5)}
                </div>
              </div>
              <p className="text-gray-700 mb-4 text-lg leading-relaxed">
                "محامي محترف أنقذني في قضية صعبة. أنصح بالتعامل معه بثقة تامة"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-slate-900" />
                </div>
                <div className="mr-4">
                  <h4 className="font-semibold text-slate-900">سارة أحمد</h4>
                  <p className="text-gray-600 text-sm">عميلة سابقة</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-500 to-transparent opacity-10"></div>
        <div className="relative max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-yellow-500">
            تبحث عن محامٍ موثوق وخبير بالقانون؟
          </h2>
          <p className="text-xl md:text-2xl mb-8 text-white leading-relaxed">
            تواصل الآن مع الأستاذ هيثم أبوالمكارم للحصول على استشارتك القانونية
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={openWhatsApp}
              className="bg-green-500 hover:bg-green-600 text-white font-semibold px-12 py-4 rounded-lg transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl text-lg"
            >
              <MessageCircle className="w-6 h-6 ml-2" />
              تواصل فورًا
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-semibold px-12 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl text-lg"
            >
              احجز استشارة
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-yellow-500 mb-4">تواصل معنا</h2>
            <div className="w-24 h-1 bg-yellow-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600">نحن هنا لخدمتكم في أي وقت</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="flex items-start space-x-4 space-x-reverse">
                <div className="bg-yellow-100 p-3 rounded-lg">
                  <MapPin className="w-6 h-6 text-yellow-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-yellow-500 mb-2">العنوان</h3>
                  <p className="text-gray-700 leading-relaxed">
                    شارع المحكمة – كفر الدوار – أمام المحكمة مباشرة
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 space-x-reverse">
                <div className="bg-yellow-100 p-3 rounded-lg">
                  <Phone className="w-6 h-6 text-yellow-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-yellow-500 mb-2">الهاتف</h3>
                  <p className="text-gray-700">01070335072</p>
                  <p className="text-gray-700">01228706770</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 space-x-reverse">
                <div className="bg-yellow-100 p-3 rounded-lg">
                  <Facebook className="w-6 h-6 text-yellow-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-yellow-500 mb-2">فيسبوك</h3>
                  <a 
                    href="https://www.facebook.com/haitham.abu.al.makarim" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-yellow-600 hover:text-yellow-800 underline"
                  >
                    haitham.abu.al.makarim
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-yellow-500 mb-6 text-center">خريطة الموقع</h3>
              <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-yellow-600 mx-auto mb-4" />
                  <p className="text-slate-900 font-semibold">شارع المحكمة - كفر الدوار</p>
                  <p className="text-gray-700">أمام المحكمة مباشرة</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Scale className="h-8 w-8 text-yellow-500 ml-2" />
                <span className="text-xl font-bold">المحامي هيثم أبوالمكارم</span>
              </div>
              <p className="text-white leading-relaxed">
                خدمات قانونية متميزة وتمثيل قضائي أمام جميع المحاكم
                بأعلى معايير المهنية والنزاهة
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4 text-yellow-500">خدماتنا</h3>
              <ul className="space-y-2 text-white">
                <li>القضايا المدنية</li>
                <li>القضايا الجنائية</li>
                <li>القضايا العسكرية</li>
                <li>شئون الأسرة</li>
                <li>الاستشارات القانونية</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4 text-yellow-500">تواصل معنا</h3>
              <div className="space-y-3 text-white">
                <p className="flex items-center">
                  <Phone className="w-4 h-4 ml-2" />
                  01070335072
                </p>
                <p className="flex items-center">
                  <MapPin className="w-4 h-4 ml-2" />
                  كفر الدوار - أمام المحكمة
                </p>
                <button
                  onClick={openWhatsApp}
                  className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg transition-colors flex items-center"
                >
                  <MessageCircle className="w-4 h-4 ml-2" />
                  واتساب
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 mt-8 pt-8 text-center text-white">
            <p>© {new Date().getFullYear()} المحامي هيثم أبوالمكارم. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <button
        onClick={openWhatsApp}
        className="fixed bottom-6 left-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-50 animate-pulse"
      >
        <MessageCircle className="w-6 h-6" />
      </button>
    </div>
  );
}

export default App;