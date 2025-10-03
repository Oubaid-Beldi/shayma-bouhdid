import React from 'react'
import Layout from '../components/Layout'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'

const IndexPage = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 pt-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
            Shayma Bouhdid
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8">
            Interior Designer | Creating Beautiful Spaces
          </p>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-12">
            Fresh graduate passionate about transforming spaces into functional and aesthetically pleasing environments.
          </p>
          <button 
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-gray-800 text-white px-8 py-3 rounded-lg hover:bg-gray-700 transition-colors"
          >
            View My Work
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12">About Me</h2>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="w-80 h-80 bg-gray-200 rounded-lg mx-auto flex items-center justify-center">
                  <span className="text-gray-500">Profile Photo</span>
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-6">Hello, I'm Shayma!</h3>
                <p className="text-gray-600 mb-6">
                  I'm a recent graduate in Interior Design with a passion for creating spaces that blend functionality 
                  with aesthetic beauty. My design philosophy centers around understanding client needs and translating 
                  them into innovative, sustainable design solutions.
                </p>
                <p className="text-gray-600 mb-6">
                  I specialize in residential and commercial spaces, with particular expertise in space planning, 
                  color theory, and sustainable design practices. I believe that good design should enhance the 
                  way people live and work.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-2">Education</h4>
                    <p className="text-gray-600 text-sm">Bachelor's in Interior Design</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Specialization</h4>
                    <p className="text-gray-600 text-sm">Residential & Commercial</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">My Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12">Get In Touch</h2>
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-semibold mb-6">Let's Work Together</h3>
                <p className="text-gray-600 mb-8">
                  I'm always excited to take on new projects and collaborate with amazing clients. 
                  Whether you're looking to redesign your home or create a new commercial space, 
                  I'd love to hear from you.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <span className="w-6 h-6 bg-gray-200 rounded mr-4"></span>
                    <span>shayma.bouhdid@email.com</span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-6 h-6 bg-gray-200 rounded mr-4"></span>
                    <span>+1 (555) 123-4567</span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-6 h-6 bg-gray-200 rounded mr-4"></span>
                    <span>Available for freelance projects</span>
                  </div>
                </div>
              </div>
              <div>
                <form className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Name
                    </label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                      placeholder="Your Name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <input 
                      type="email" 
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                      placeholder="your.email@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Message
                    </label>
                    <textarea 
                      rows="4"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                      placeholder="Tell me about your project..."
                    ></textarea>
                  </div>
                  <button 
                    type="submit"
                    className="w-full bg-gray-800 text-white py-3 rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}

export default IndexPage