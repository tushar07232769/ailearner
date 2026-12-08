import Razorpay from 'razorpay'

export const getRazorpayInstance = () => {
  const keyId = process.env.RAZORPAY_KEY_ID || 'dummy_key_id'
  const keySecret = process.env.RAZORPAY_KEY_SECRET || 'dummy_key_secret'

  return new Razorpay({
    key_id: keyId,
    key_secret: keySecret,
  })
}
