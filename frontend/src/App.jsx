import React, { useContext } from 'react';
import { Routes, Route, Link, Navigate } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import Notes from './pages/Notes';
import { Authcontext } from './context/Authcontext';

function PrivateRoute({ children }) {
	const { user } = useContext(Authcontext);
	return user ? children : <Navigate to="/login" />;
}

export default function App() {
	const { user, logout } = useContext(Authcontext);
	return (
		<div className="p-6 font-sans bg-gray-50 min-h-screen">
			<nav className="flex items-center justify-between mb-6 p-4 bg-white shadow rounded-lg">
				<div className="space-x-4">
					<Link 
						to="/" 
						className="text-blue-600 hover:text-blue-800 font-medium transition"
					>
						Notes
					</Link>
					<Link 
						to="/register" 
						className="text-blue-600 hover:text-blue-800 font-medium transition"
					>
						Register
					</Link>
					<Link 
						to="/login" 
						className="text-blue-600 hover:text-blue-800 font-medium transition"
					>
						Login
					</Link>
				</div>
				{user && (
					<button
						onClick={logout}
						className="ml-4 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
					>
						Logout
					</button>
				)}
			</nav>

			<Routes>
				<Route path="/" element={<PrivateRoute><Notes /></PrivateRoute>} />
				<Route path="/register" element={<Register />} />
				<Route path="/login" element={<Login />} />
			</Routes>
		</div>
	);
}
