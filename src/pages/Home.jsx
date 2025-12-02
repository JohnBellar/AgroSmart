import { FaSun, FaCloudRain, FaExclamationTriangle } from 'react-icons/fa';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function Home() {
  // Dummy market data
  const marketData = {
    labels: ['Sunflower', 'Mustard', 'Groundnut'],
    datasets: [
      {
        label: 'Price (₹/ton)',
        data: [5000, 4800, 5200],
        backgroundColor: ['#22c55e', '#facc15', '#f97316'],
        borderRadius: 6,
      },
    ],
  };

  const marketOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: true, text: 'Market Prices', font: { size: 18 } },
      tooltip: {
        callbacks: {
          label: function (context) {
            return `₹ ${context.raw}/ton`;
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 500,
          callback: function (value) {
            return '₹' + value;
          },
        },
      },
    },
  };

  return (
    <div
      className="space-y-12 p-8 font-sans text-gray-800 min-h-screen"
      style={{
        backgroundImage: "url('/src/bg/home.png')",
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
      }}
    >

      {/* Personalized Crop Recommendation */}
      <div className="bg-gradient-to-r from-green-500 to-green-700 text-white rounded-2xl p-8 shadow-2xl">
        <h2 className="text-3xl font-bold mb-6">🌱 Personalized Crop Recommendation</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-green-800 rounded-xl p-6 text-center">
            <p className="text-sm">Recommended Crop</p>
            <p className="text-2xl font-extrabold">Sunflower</p>
          </div>
          <div className="bg-green-600 rounded-xl p-6 text-center">
            <p className="text-sm">Expected Yield</p>
            <p className="text-2xl font-extrabold">2.5 tons</p>
          </div>
          <div className="bg-green-300 rounded-xl p-6 text-center text-black">
            <p className="text-sm">Estimated Profit</p>
            <p className="text-2xl font-extrabold">₹12,000</p>
          </div>
        </div>
      </div>

      {/* Weather Summary */}
      <div className="bg-gradient-to-r from-blue-400 to-blue-600 rounded-2xl p-8 shadow-2xl text-white flex flex-col md:flex-row justify-between items-center relative overflow-hidden">
  {/* Floating clouds on right side */}
<div className="absolute top-10 right-20 text-6xl opacity-20 animate-float-cloud-right hidden md:block">☁️</div>
<div className="absolute top-20 right-32 text-5xl opacity-20 animate-float-cloud-right hidden md:block">☁️</div>
<div className="absolute top-16 right-44 text-6xl opacity-20 animate-float-cloud-right hidden md:block">☁️</div>
{/* Animated sun on right side */}
<div className="text-9xl opacity-20 absolute top-1/2 -translate-y-1/2 right-16 animate-float-sun-right hidden md:block">
  ☀️
</div>


  {/* Weather metrics */}
  <div className="relative z-10 space-y-3 w-full md:w-2/3">
    <h2 className="text-3xl font-bold mb-4">☀️ Weather Summary</h2>
    <div className="space-y-2">
      {/* Temperature */}
      <div>
        <p className="text-xl flex items-center mb-1"><FaSun className="mr-2 text-yellow-300"/> Temperature: 32°C</p>
        <div className="w-full h-3 bg-blue-300 rounded-full">
          <div className="h-3 bg-yellow-400 rounded-full" style={{ width: '64%' }}></div>
        </div>
      </div>

      {/* Humidity */}
      <div>
        <p className="text-xl flex items-center mb-1">💧 Humidity: 45%</p>
        <div className="w-full h-3 bg-blue-300 rounded-full">
          <div className="h-3 bg-blue-500 rounded-full" style={{ width: '45%' }}></div>
        </div>
      </div>

      {/* Sunlight hours */}
      <div>
        <p className="text-xl flex items-center mb-1">🌞 Sunlight: 7h</p>
        <div className="w-full h-3 bg-blue-300 rounded-full">
          <div className="h-3 bg-yellow-300 rounded-full" style={{ width: '58%' }}></div>
        </div>
      </div>

      {/* Rain */}
      <div className="flex items-center text-xl mt-2">
        <FaCloudRain className="mr-2 text-blue-200"/> Rain Expected: No
      </div>
    </div>
  </div>
</div>


      {/* Today's Alerts */}
      <div>
        <h2 className="text-3xl font-bold mb-6 text-red-700">⚠️ Today’s Alerts</h2>
        <div className="space-y-4">
          <div className="bg-red-600 text-white rounded-xl p-4 flex items-center shadow-lg">
            <FaExclamationTriangle className="mr-3"/> Pest/Disease Risk: Medium
          </div>
          <div className="bg-orange-500 text-white rounded-xl p-4 flex items-center shadow-lg">
            <FaExclamationTriangle className="mr-3"/> Irrigation Needed: Yes
          </div>
          <div className="bg-yellow-300 text-black rounded-xl p-4 flex items-center shadow-lg">
            <FaExclamationTriangle className="mr-3"/> Rain Expected: No
          </div>
          <div className="bg-red-700 text-white rounded-xl p-4 shadow-lg">Tank Water: 50% Full</div>
          <div className="bg-red-800 text-white rounded-xl p-4 shadow-lg">Motor Auto-Stopped</div>
        </div>
      </div>

      {/* Market Price Highlights with Chart */}
      <div className="bg-green-50 rounded-2xl shadow-2xl p-8">
        <h2 className="text-3xl font-bold mb-6">💰 Market Price Highlights</h2>
        <Bar data={marketData} options={marketOptions} />
      </div>

    </div>
  );
}
