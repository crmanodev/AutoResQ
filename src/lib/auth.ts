export const DEMO_OTP = "123456";
export type Session = { role: "customer" | "mechanic"; userId: string; name: string } | null;

export function verifyDemoOtp(otp: string) {
  return otp === DEMO_OTP;
}
