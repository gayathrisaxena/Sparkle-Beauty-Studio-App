import './globals.css';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from '@/context/AuthContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

export const metadata = {
  title: 'Sparkle Beauty Studio | Premium Beauty Salon - Gayathri Saxena',
  description: 'Experience luxury beauty services at Sparkle Beauty Studio by Gayathri Saxena. Book appointments for hair, skin, makeup, spa, bridal packages and more in Hyderabad.',
  keywords: 'beauty salon, Hyderabad, hair services, facial, makeup, bridal, spa, wellness, Gayathri Saxena',
  openGraph: {
    title: 'Sparkle Beauty Studio',
    description: 'Premium Beauty & Wellness Services in Hyderabad',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-salon-cream">
        <AuthProvider>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: {
                background: '#fff',
                color: '#2D1B25',
                border: '1px solid #FADADD',
                borderRadius: '12px',
                boxShadow: '0 4px 20px rgba(183,110,121,0.15)',
              },
              success: { iconTheme: { primary: '#B76E79', secondary: '#fff' } },
              error: { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
            }}
          />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
        </AuthProvider>
      </body>
    </html>
  );
}
