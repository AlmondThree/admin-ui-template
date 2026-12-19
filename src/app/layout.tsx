import { Outfit } from 'next/font/google';
import './globals.css';

import { SidebarProvider } from '@/context/SidebarContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { AuthProps, AuthProvider } from '@/context/AuthContext';

import { cookies } from 'next/headers';
import { Token } from '@/models/Token';
import { getInitialUsername } from '@/utils/transform/getInitialUsername';

import { decryptData } from "@/utils/encrypt/decryptData";

const outfit = Outfit({
  subsets: ["latin"],
});

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const AuthProps: AuthProps = {
    tenantId: '',
    name: 'Donny Fadhillah',
    username: '',
    initial: '',
    email: 'donny.fadhillah@traxify.com',
    roles: [],
  }
  
  const cookieStore = await cookies();

  const cookieToken = cookieStore.get("__Secure-SIDCC")?.value;

  if (cookieToken) {
    const decryptedSessionData = await decryptData(cookieToken!, process.env.NEXT_PUBLIC_SECRET_AUTH!);
    const tokenClass = new Token(JSON.parse(decryptedSessionData!).access_token);
    AuthProps.username = tokenClass.username || '';
    AuthProps.tenantId = tokenClass.tenantId || '';
    AuthProps.roles = await tokenClass.getRoles() || [];
  }

  AuthProps.initial = getInitialUsername(AuthProps.username);

  return (
    <html lang="en">
      <body className={`${outfit.className} dark:bg-gray-900`}>
        <ThemeProvider>
          <AuthProvider AuthProps={AuthProps}>
            <SidebarProvider>{children}</SidebarProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
