import {
  Leaf,
  Mail,
  Globe,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 mt-24">

      <div className="max-w-7xl mx-auto px-8 py-16">

        <div className="grid md:grid-cols-3 gap-12">

          {/* Logo */}

          <div>

            <div className="flex items-center gap-3 mb-5">

              <Leaf
                size={32}
                className="text-green-400"
              />

              <div>

                <h2 className="text-2xl font-bold text-white">
                  EcoAI
                </h2>

                <p className="text-green-400 text-sm">
                  AI Powered Carbon Footprint Tracker
                </p>

              </div>

            </div>

            <p className="text-slate-400 leading-7">

              Monitor your carbon footprint,
              receive AI-powered recommendations,
              predict future emissions and build
              a greener tomorrow.

            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-xl font-semibold text-white mb-5">
              Quick Links
            </h3>

            <div className="space-y-3">

              <a
                href="/"
                className="block text-slate-400 hover:text-green-400 transition"
              >
                Home
              </a>

              <a
                href="#features"
                className="block text-slate-400 hover:text-green-400 transition"
              >
                Features
              </a>

              <a
                href="/dashboard"
                className="block text-slate-400 hover:text-green-400 transition"
              >
                Dashboard
              </a>

            </div>

          </div>

          {/* Tech Stack */}

          <div>

            <h3 className="text-xl font-semibold text-white mb-5">
              Built With
            </h3>

            <div className="flex flex-wrap gap-3">

              <span className="bg-slate-800 px-4 py-2 rounded-xl">
                ⚛ React
              </span>

              <span className="bg-slate-800 px-4 py-2 rounded-xl">
                🐍 Flask
              </span>

              <span className="bg-slate-800 px-4 py-2 rounded-xl">
                🗄 SQLite
              </span>

              <span className="bg-slate-800 px-4 py-2 rounded-xl">
                🤖 ML
              </span>

              <span className="bg-slate-800 px-4 py-2 rounded-xl">
                📊 Chart.js
              </span>

            </div>

            <div className="flex gap-5 mt-8">

              

              <Mail className="text-slate-400 hover:text-white cursor-pointer transition"/>

              <Globe className="text-slate-400 hover:text-white cursor-pointer transition"/>

            </div>

          </div>

        </div>

        <div className="border-t border-slate-800 mt-14 pt-8 flex flex-col md:flex-row justify-between items-center">

          <p className="text-slate-500">

            © 2026 EcoAI • Built with ❤️ using React, Flask, SQLite & Machine Learning

          </p>

          <p className="text-green-400 mt-4 md:mt-0">

            Empowering Sustainable Living 🌱

          </p>

        </div>

      </div>

    </footer>
  );
}