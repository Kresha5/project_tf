import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import WhatsAppFloatingButton from './WhatsAppFloatingButton.jsx';
import ScrollTopButton from './ScrollTopButton.jsx';

function Layout({ children }) {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="page-content">{children}</main>
      <Footer />
      <WhatsAppFloatingButton />
      <ScrollTopButton />
    </div>
  );
}

export default Layout;

