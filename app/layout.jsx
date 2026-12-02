import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/chakra-petch/600.css';
import './globals.css';

export const metadata = {
  title: 'Highlight Business Portal — Home',
  description: 'Business home: latest news, posted jobs and applicants, events and registrations, interactions and communities.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
