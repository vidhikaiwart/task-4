import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import { getProfile } from '../services/authService';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        if (token) {
          const res = await getProfile(token);
          setUser(res.data);
        }
      } catch (err) {
        setError('Failed to fetch user profile');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-yellow-300 via-yellow-100 to-white">
        <Navbar />
        <div className="flex items-center justify-center h-64 sm:h-80">
          <div className="text-lg sm:text-xl text-gray-600">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-300 via-yellow-100 to-white">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-6 sm:mb-8 bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
          Dashboard
        </h1>
        
        {error && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-4 rounded max-w-md mx-auto text-sm">
            {error}
          </div>
        )}

        {user && (
          <div className="bg-white/90 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-2xl max-w-md mx-auto transform hover:scale-105 transition-all duration-300 m-4">
            <div className="text-center">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl sm:text-4xl">
                👤
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800">{user.name}</h2>
              <p className="text-gray-600 mt-2 text-sm sm:text-base">{user.email}</p>
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-xs sm:text-sm text-gray-500 break-all">User ID: {user._id}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;