// export default function Home() {
//   return (
//     <div className="home-page">
//       <h2>Welcome to My App!</h2>
//       <p>This is the home page of your Next.js application.</p>
//     </div>
//   );
// }
import Card from '../components/Card';
import { FaRocket, FaPalette, FaCogs } from 'react-icons/fa';

export default function Home() {
  return (
    <main className="container">
      
      <h1 className="heading">Build Stunning Web Apps</h1>
      <p className="subtext">
        Modern UI, smooth animations, and scalable architecture.
      </p>

      <div className="grid">
        <Card 
          title="Fast Performance"
          content="Optimized for speed with modern technologies."
          icon={FaRocket}
        />
        <Card 
          title="Beautiful UI"
          content="Clean, elegant, and user-friendly design."
          icon={FaPalette}
        />
        <Card 
          title="Customizable"
          content="Flexible components for any project."
          icon={FaCogs}
        />
      </div>

    </main>
  );
}