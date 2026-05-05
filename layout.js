import "./globals.css";

export const metadata = {
  title: "Figmaa App | تعلم واحتراف فيجما",
  description: "دورة احتراف تصميم واجهات المستخدم باستخدام فيجما",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-[#0f0f12] text-white antialiased">
        {/* شريط التنقل (Navbar) */}
        <nav className="fixed top-0 left-0 w-full z-50 bg-[#0f0f12]/80 backdrop-blur-md border-b border-white/10">
          <div className="max-w-6xl mx-auto px-6 h-16 flex justify-between items-center">
            {/* اللوجو */}
            <a href="/home" className="text-xl font-black bg-linear-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              FIGMAA
            </a>

            {/* الروابط */}
            <div className="flex gap-6 items-center">
              <a href="/home" className="text-sm text-gray-400 hover:text-white transition-colors">الرئيسية</a>
              <a href="/CourseContent" className="text-sm text-gray-400 hover:text-white transition-colors">الفهرس</a>
              <a href="/task" className="text-sm bg-purple-600/20 text-purple-400 px-4 py-1.5 rounded-full border border-purple-500/30 hover:bg-purple-600 hover:text-white transition-all">
                المشروع
              </a>
            </div>
          </div>
        </nav>

        {/* محتوى الصفحات */}
        <main className="pt-16">
          {children}
        </main>

        {/* فوتر بسيط (Footer) */}
        <footer className="py-8 border-t border-white/5 text-center text-gray-600 text-sm">
          <p>© 2024 جميع الحقوق محفوظة لـ Figmaa App</p>
        </footer>
      </body>
    </html>
  );
}