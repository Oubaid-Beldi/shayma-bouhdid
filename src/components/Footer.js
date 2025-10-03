import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-6 text-center">
        <p>&copy; 2025 Shayma Bouhdid. All rights reserved.</p>
        <div className="flex justify-center space-x-6 mt-4">
          <a href="#" className="hover:text-gray-300 transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-gray-300 transition-colors">Instagram</a>
          <a href="#" className="hover:text-gray-300 transition-colors">Behance</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer