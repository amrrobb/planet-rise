import React from 'react';
import { GhibliGameComponent } from '@/components/GhibliGameComponent';

export default function GhibliPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-200 via-green-100 to-yellow-50">
      {/* Header with Ghibli-style */}
      <header className="p-6 text-center">
        <h1 className="text-4xl font-bold text-green-800 mb-2" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
          🌸 PlanetRise: Ghibli Edition 🌍
        </h1>
        <p className="text-lg text-green-600" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
          A heartwarming carbon credit adventure
        </p>
      </header>

      {/* Main game area */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Game container */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-xl border-4 border-green-200">
            <GhibliGameComponent />
          </div>

          {/* Instructions */}
          <div className="mt-8 bg-yellow-50/80 backdrop-blur-sm rounded-2xl p-6 border-4 border-yellow-200">
            <h2 className="text-2xl font-bold text-green-800 mb-4" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
              🎮 How to Play
            </h2>
            <div className="grid md:grid-cols-2 gap-4 text-green-700" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
              <div>
                <h3 className="font-bold text-lg mb-2">🌍 Interactive Planet:</h3>
                <ul className="space-y-1 ml-4">
                  <li>• Click the planet to retire carbon credits</li>
                  <li>• Watch spirits appear as you help</li>
                  <li>• Enjoy the magical animations</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">🧚 Forest Spirits:</h3>
                <ul className="space-y-1 ml-4">
                  <li>• Tap spirits to see their messages</li>
                  <li>• Forest spirits love clean air</li>
                  <li>• Water spirits protect oceans</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Features showcase */}
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="bg-sky-50/80 backdrop-blur-sm rounded-2xl p-6 border-4 border-sky-200 text-center">
              <div className="text-4xl mb-2">🌸</div>
              <h3 className="font-bold text-green-800 mb-2" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
                Ghibli Aesthetic
              </h3>
              <p className="text-green-700" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
                Soft colors, gentle animations, and heartwarming characters
              </p>
            </div>
            <div className="bg-green-50/80 backdrop-blur-sm rounded-2xl p-6 border-4 border-green-200 text-center">
              <div className="text-4xl mb-2">🌳</div>
              <h3 className="font-bold text-green-800 mb-2" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
                Carbon Retirement
              </h3>
              <p className="text-green-700" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
                Make a real impact with cute, interactive gameplay
              </p>
            </div>
            <div className="bg-yellow-50/80 backdrop-blur-sm rounded-2xl p-6 border-4 border-yellow-200 text-center">
              <div className="text-4xl mb-2">✨</div>
              <h3 className="font-bold text-green-800 mb-2" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
                Magic & Joy
              </h3>
              <p className="text-green-700" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
                Experience the wonder of helping our planet
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 p-6 text-center bg-green-100/50 backdrop-blur-sm">
        <p className="text-green-700" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
          Made with ❤️ for the planet | Powered by Hedera Blockchain 🌍
        </p>
      </footer>
    </div>
  );
}