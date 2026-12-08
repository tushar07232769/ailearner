import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata = { title: 'Terms of Service — AI Security Certification' }

export default function TermsOfService() {
  return (
    <>
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 bg-[#0f172a] min-h-screen">
        <h1 className="text-3xl font-bold mb-2 text-white">Terms of Service</h1>
        <p className="text-slate-400 mb-8 text-sm">Last updated: August 2026</p>

        <div className="space-y-6">
          <section>
            <h2 className="text-xl font-semibold mb-2 text-white">1. Acceptance of Terms</h2>
            <p className="text-slate-400">By creating an account and accessing the AI Security Certification platform, you agree to these terms. If you do not agree, please do not use the platform.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold mb-2 text-white">2. Course Access</h2>
            <p className="text-slate-400">Chapter 1 (Introduction to AI Security) is available free of charge. Chapters 2-8, interactive labs, the certificate, and the digital badge require a one-time payment of ₹3,999. Upon successful payment, you receive 12 months of unlimited access to all current and future content from your subscription date.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold mb-2 text-white">3. Access Period &amp; Renewal</h2>
            <p className="text-slate-400">Your subscription grants <strong className="text-slate-200">12 months of full, unlimited access</strong> starting from your date of enrollment. This includes all course modules, hands-on labs, interview prep, and any content updates published during your active subscription window. After 12 months, access to the course content expires. You may renew your subscription at the then-current price to extend access for another 12-month period. Your earned certificate and digital badge remain valid and verifiable indefinitely, even after your subscription expires.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold mb-2 text-white">4. Payment</h2>
            <p className="text-slate-400">Payments are processed via Razorpay using 100+ supported payment methods. All transactions are secure and encrypted. The launch offer price of ₹3,999 (60% off the regular ₹9,999) is subject to change without notice.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold mb-2 text-white">5. Certificate & Badge</h2>
            <p className="text-slate-400">A certificate of completion and digital badge are awarded upon completion of all 31 modules across 8 chapters. Progress is tracked via browser localStorage. The certificate includes your name, a unique certificate ID, and the completion date.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold mb-2 text-white">6. Refund Policy</h2>
            <p className="text-slate-400">Given the digital nature of the course content, all sales are final. If you experience technical issues preventing access after payment, please contact support for resolution.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold mb-2 text-white">7. Prohibited Use</h2>
            <ul className="text-slate-400 list-disc pl-5 space-y-1">
              <li>Sharing your account credentials with others</li>
              <li>Redistributing or reselling course content</li>
              <li>Using the labs for attacking systems you do not own or have permission to test</li>
              <li>Attempting to bypass the payment system</li>
            </ul>
          </section>
          <section>
            <h2 className="text-xl font-semibold mb-2 text-white">8. Disclaimer</h2>
            <p className="text-slate-400">This course is for educational purposes only. The authors and platform operators are not responsible for any misuse of the techniques taught. Always follow responsible disclosure and applicable laws.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold mb-2 text-white">9. Changes to Terms</h2>
            <p className="text-slate-400">We reserve the right to update these terms at any time. Continued use of the platform after changes constitutes acceptance of the new terms.</p>
          </section>
        </div>
      </div>
      <Footer />
    </>
  )
}
