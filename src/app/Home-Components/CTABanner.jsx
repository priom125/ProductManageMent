import { ArrowRight } from 'lucide-react'
import React from 'react'

function CTABanner() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-r from-blue-600 to-purple-600 mb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-lg md:text-xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Join over 10,000 users who are already building amazing products with our platform
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center">
                Start Free Trial
                <ArrowRight size={20} className="ml-2" />
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-blue-600 transition-all duration-200">
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </section>
  )
}

export default CTABanner