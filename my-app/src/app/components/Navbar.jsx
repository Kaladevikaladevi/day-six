import Link from 'next/link';

export default function Navbar() {
  return (
    <nav style={{ background: '#333', padding: '1rem' }} >

      <Link href="/" style={{ color: 'white', marginRight: "10px", textDecoration: 'none' }}>Home</Link>
      <Link href="/about" style={{ color: 'white', marginRight: "10px", textDecoration: 'none' }}>About</Link>
      <Link href="/contact" style={{ color: 'white', marginRight: "10px",textDecoration: 'none' }}>Contact</Link>
      
      <Link href="/users" style={{ color: 'white', marginRight: "10px",textDecoration: 'none' }}>Users-client</Link>
      
      <Link href="/users-server" style={{ color: 'white', marginRight: "10px",textDecoration: 'none' }}>Users-Server</Link>
      
    </nav>
  );
}