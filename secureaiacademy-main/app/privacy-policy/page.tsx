import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata = { title: 'Privacy Policy — AI Security Certification' }

export default function PrivacyPolicy() {
  return (
    <>
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 bg-[#0f172a] min-h-screen">
        <h1 className="text-3xl font-bold mb-2 text-white">Privacy Policy</h1>
        <p className="text-slate-400 mb-8 text-sm">Last updated: August 2026</p>

        <div className="space-y-6">
          <section>
            <h2 className="text-xl font-semibold mb-2 text-white">1. Information We Collect</h2>
            <p className="text-slate-400">We collect your email address and password (encrypted via bcrypt) when you create an account. Payment information is processed by Razorpay — we never store your card details or banking information on our servers.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold mb-2 text-white">2. How We Use Your Information</h2>
            <ul className="text-slate-400 list-disc pl-5 space-y-1">
              <li>To authenticate your account and manage course access</li>
              <li>To process and verify payments via Razorpay</li>
              <li>To track your course progress and module completion</li>
              <li>To issue certificates and digital badges upon completion</li>
              <li>To provide support and communicate about your enrollment</li>
            </ul>
          </section>
          <section>
            <h2 className="text-xl font-semibold mb-2 text-white">3. Data Storage</h2>
            <p className="text-slate-400">Your account data is stored securely. Passwords are hashed using bcrypt. Authentication tokens are stored in httpOnly cookies. Course progress is stored in your browser&apos;s localStorage. We do not sell or share your data with third parties.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold mb-2 text-white">4. Payment Processing</h2>
            <p className="text-slate-400">All payments are processed by Razorpay, a PCI-DSS compliant payment gateway. We receive only the payment status and transaction ID — never your card number, CVV, or banking credentials.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold mb-2 text-white">5. Cookies</h2>
            <p className="text-slate-400">We use essential cookies for authentication (httpOnly session token) and localStorage for course progress tracking. We do not use tracking or advertising cookies.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold mb-2 text-white">6. Your Rights</h2>
            <p className="text-slate-400">You can request deletion of your account and associated data at any time by contacting us. Upon account deletion, your progress, certificates, and payment records will be permanently removed.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold mb-2 text-white">7. Contact</h2>
            <p className="text-slate-400">For privacy concerns, please contact us through the platform&apos;s support channels.</p>
          </section>
        </div>
      </div>
      <Footer />
    </>
  )
}
