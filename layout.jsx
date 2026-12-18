import "./globals.css";
export const metadata = {
  title: "Economics Hub | Exam Prep",
  description: "Numerical-first Economics exam preparation"
};
export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
