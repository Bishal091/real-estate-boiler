import { useContext } from 'react';
import AuthContext from '../context/AuthContext';
import { FiHome, FiCheckCircle } from 'react-icons/fi';

const Home = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center">
        <div className="flex justify-center mb-6">
          <FiHome className="h-16 w-16 text-blue-600" />
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome, {user?.name}!
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          You have successfully logged in to the Real Estate Application.
        </p>
        <div className="bg-white rounded-lg shadow-md p-8 max-w-2xl mx-auto">
          <div className="flex items-center justify-center mb-4">
            <FiCheckCircle className="h-12 w-12 text-green-500" />
          </div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Authentication Successful
          </h2>
          <div className="text-left space-y-2 text-gray-600">
            <p><strong>Email:</strong> {user?.email}</p>
            <p><strong>Name:</strong> {user?.name}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

