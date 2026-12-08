import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata = { title: 'Security Disclosure — AI Security Certification' }

export default function SecurityDisclosure() {
  return (
    <>
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 bg-[#0f172a] min-h-screen">
        <h1 className="text-3xl font-bold mb-2 text-white">Security Disclosure</h1>
        <p className="text-slate-400 mb-8 text-sm">Last updated: August 2026</p>

        <div className="space-y-6">
          <section>
            <h2 className="text-xl font-semibold mb-2 text-white">Responsible Disclosure</h2>
            <p className="text-slate-400">We take the security of our platform seriously. If you discover a vulnerability, we ask that you responsibly disclose it to us rather than publicly exposing it. We commit to acknowledging and addressing valid reports promptly.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold mb-2 text-white">Educational Purpose</h2>
            <p className="text-slate-400">This platform teaches AI security techniques including attack methods. All labs and simulations are designed for educational purposes in a controlled environment. Users must not apply these techniques against systems they do not own or lack explicit permission to test.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold mb-2 text-white">Platform Security Measures</h2>
            <ul className="text-slate-400 list-disc pl-5 space-y-1">
              <li>Passwords hashed with bcrypt (salted, 10+ rounds)</li>
              <li>Authentication via httpOnly cookies with JWT</li>
              <li>Payment processing through PCI-DSS compliant Razorpay</li>
              <li>No storage of card details or banking credentials</li>
              <li>Server-side payment signature verification</li>
              <li>Webhook-based payment confirmation as backup</li>
            </ul>
          </section>
          <section>
            <h2 className="text-xl font-semibold mb-2 text-white">Known Limitations</h2>
            <p className="text-slate-400">This is a client-side authenticated application. User state (including payment status) is stored in browser localStorage and verified against server-side records. Advanced users could theoretically modify client-side state, but actual course access and certificate generation require server-side payment verification.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold mb-2 text-white">Reporting a Vulnerability</h2>
            <p className="text-slate-400">If you find a security issue, please report it through the platform&apos;s support channels with: description of the vulnerability, steps to reproduce, and potential impact. We will investigate and respond within 48 hours.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold mb-2 text-white">Scope</h2>
            <p className="text-slate-400">This disclosure covers the web platform at secureaiacademy. It does not cover third-party services (Razorpay, Vercel, GitHub) which have their own security policies.</p>
          </section>
        </div>
      </div>
      <Footer />
    </>
  )
}
