import { ProjectCard } from "./ProjectCard";
import { Sparkles, Users, Layout, TrendingUp, MessageSquare } from "lucide-react";

export const Projects = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-xl font-semibold mb-10 text-foreground/60">
          Featured Projects
        </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Main Projects - Full Stack Applications */}
          <ProjectCard
            title="Upfront"
            description="Organize tasks, track progress, manage projects, and boost productivity effortlessly."
            colorClass="bg-[#c5d3f5] text-[#1a1a1a]"
            link="https://upfront.onrender.com/"
            size="large"
            preview={
              <div className="mt-6 space-y-3">
                {/* Task Card 1 */}
                <div className="bg-white rounded-xl p-3 shadow-sm">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs text-blue-600 font-medium">◆ Medium</span>
                      </div>
                      <p className="text-xs font-medium mb-2">Design the logo</p>
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <span>💬 3</span>
                        <span>Jul 30 → Aug 23</span>
                      </div>
                    </div>
                    <div className="flex -space-x-2">
                      <div className="w-6 h-6 rounded-full bg-orange-400"></div>
                      <div className="w-6 h-6 rounded-full bg-pink-400"></div>
                    </div>
                  </div>
                </div>

                {/* Task Card 2 */}
                <div className="bg-white rounded-xl p-3 shadow-sm">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs text-red-600 font-medium">⬆ High</span>
                      </div>
                      <p className="text-xs font-medium mb-2">Create a database schema</p>
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <span>💬 5</span>
                      </div>
                    </div>
                    <div className="flex -space-x-2">
                      <div className="w-6 h-6 rounded-full bg-green-400"></div>
                      <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-white text-[10px]">
                        You
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Navigation */}
                <div className="bg-gray-700 rounded-2xl p-3 flex items-center justify-around">
                  <button className="flex flex-col items-center gap-1 text-white">
                    <Sparkles className="h-4 w-4" />
                    <span className="text-[10px]">Generate</span>
                  </button>
                  <button className="flex flex-col items-center gap-1 text-white">
                    <Users className="h-4 w-4" />
                    <span className="text-[10px]">Collaborate</span>
                  </button>
                  <button className="flex flex-col items-center gap-1 text-white">
                    <Layout className="h-4 w-4" />
                    <span className="text-[10px]">Templates</span>
                  </button>
                  <button className="flex flex-col items-center gap-1 text-white">
                    <TrendingUp className="h-4 w-4" />
                    <span className="text-[10px]">Track Progress</span>
                  </button>
                </div>
              </div>
            }
          />



                    <ProjectCard
            title="Gerayo"
            description="Your smart companion for hassle-free bus travel - track, book, and journey with ease."
            colorClass="bg-gradient-to-br from-emerald-50 to-teal-100 text-[#1a1a1a]"
            link="https://gerayo.onrender.com/"
            preview={
              <div className="mt-6 space-y-3">
                {/* Bus Ticket Card */}
                <div className="bg-gradient-to-br from-teal-600 to-emerald-700 text-white rounded-xl p-4 shadow-lg relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
                  
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">🚌</span>
                        <span className="text-xs font-medium">Express Ticket</span>
                      </div>
                      <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">Gate 5</span>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-[10px] text-white/70">From</p>
                        <p className="text-sm font-medium">Kigali</p>
                      </div>
                      <div className="flex-1 mx-4 border-t border-dashed border-white/30 relative">
                        <span className="absolute -top-2 left-1/2 -translate-x-1/2 text-xs">🔄</span>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] text-white/70">To</p>
                        <p className="text-sm font-medium">Musanze</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <div>
                        <p className="text-white/70">Departure</p>
                        <p className="font-medium">09:30 AM</p>
                      </div>
                      <div>
                        <p className="text-white/70">Duration</p>
                        <p className="font-medium">2h 30m</p>
                      </div>
                      <div>
                        <p className="text-white/70">Seat</p>
                        <p className="font-medium">23B</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-4 gap-2">
                  <div className="bg-white rounded-xl p-2 text-center shadow-sm">
                    <span className="text-lg">🎟️</span>
                    <p className="text-[10px] mt-1">Book</p>
                  </div>
                  <div className="bg-white rounded-xl p-2 text-center shadow-sm">
                    <span className="text-lg">🔍</span>
                    <p className="text-[10px] mt-1">Track</p>
                  </div>
                  <div className="bg-white rounded-xl p-2 text-center shadow-sm">
                    <span className="text-lg">📱</span>
                    <p className="text-[10px] mt-1">Mobile</p>
                  </div>
                  <div className="bg-white rounded-xl p-2 text-center shadow-sm">
                    <span className="text-lg">💳</span>
                    <p className="text-[10px] mt-1">Pay</p>
                  </div>
                </div>

                {/* Live Status */}
                <div className="bg-white rounded-xl p-3 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <p className="text-xs font-medium">Live Tracking</p>
                    </div>
                    <p className="text-[10px] text-gray-500">3 buses nearby</p>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[10px] text-gray-500">
                    <p>Next bus: 5 min</p>
                    <p>Route: Downtown Express</p>
                  </div>
                </div>
              </div>
            }
          />

          <ProjectCard
            title="QuoteMate"
            description="Discover and share inspiring quotes from renowned thinkers across history."
            colorClass="bg-gradient-to-br from-[#f8f9fa] to-[#e9ecef] text-[#1a1a1a]"
            link="https://quotemate.onrender.com/"
            preview={
              <div className="mt-6 space-y-3">
                {/* Featured Quote Card */}
                <div className="bg-gradient-to-br from-purple-600 to-blue-700 text-white rounded-xl p-4 shadow-lg relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
                  
                  <div className="relative z-10 space-y-3">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">Quote of the Day</span>
                    </div>
                    
                    <p className="text-sm font-medium leading-relaxed italic">
                      "The future belongs to those who believe in the beauty of their dreams."
                    </p>
                    
                    <div className="flex items-center justify-between pt-2">
                      <div>
                        <p className="text-xs font-medium">Eleanor Roosevelt</p>
                        <p className="text-[10px] text-white/70">American First Lady</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button className="p-1.5 bg-white/10 rounded-full hover:bg-white/20">
                          🔖
                        </button>
                        <button className="p-1.5 bg-white/10 rounded-full hover:bg-white/20">
                          ↗️
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Categories */}
                <div className="grid grid-cols-4 gap-2">
                  <div className="bg-white rounded-xl p-2 text-center shadow-sm">
                    <span className="text-lg">💭</span>
                    <p className="text-[10px] mt-1">Wisdom</p>
                  </div>
                  <div className="bg-white rounded-xl p-2 text-center shadow-sm">
                    <span className="text-lg">❤️</span>
                    <p className="text-[10px] mt-1">Love</p>
                  </div>
                  <div className="bg-white rounded-xl p-2 text-center shadow-sm">
                    <span className="text-lg">⭐</span>
                    <p className="text-[10px] mt-1">Success</p>
                  </div>
                  <div className="bg-white rounded-xl p-2 text-center shadow-sm">
                    <span className="text-lg">🎯</span>
                    <p className="text-[10px] mt-1">Goals</p>
                  </div>
                </div>

                {/* Bottom Stats */}
                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-white rounded-xl p-2 text-center shadow-sm">
                    <p className="text-sm font-semibold">10k+</p>
                    <p className="text-[10px] text-gray-500">Quotes</p>
                  </div>
                  <div className="bg-white rounded-xl p-2 text-center shadow-sm">
                    <p className="text-sm font-semibold">500+</p>
                    <p className="text-[10px] text-gray-500">Authors</p>
                  </div>
                  <div className="bg-white rounded-xl p-2 text-center shadow-sm">
                    <p className="text-sm font-semibold">8</p>
                    <p className="text-[10px] text-gray-500">Languages</p>
                  </div>
                </div>
              </div>
            }
          />

          <ProjectCard
            title="Otto"
            description="Your intelligent AI companion for creative solutions, coding assistance, and innovative ideas."
            colorClass="bg-gradient-to-br from-blue-50 to-indigo-100 text-[#1a1a1a]"
            link="https://otto-ai.onrender.com/"
            preview={
              <div className="mt-6 space-y-3">
                {/* Chat Interface */}
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm">🤖</span>
                    </div>
                    <div>
                      <p className="text-xs font-medium">Otto AI</p>
                      <p className="text-[10px] text-gray-500">Always ready to help</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    <div className="bg-gray-100 rounded-xl p-2 ml-auto max-w-[80%]">
                      <p className="text-xs">Help me with React hooks</p>
                    </div>
                    <div className="bg-blue-50 rounded-xl p-2 max-w-[80%]">
                      <p className="text-xs">I'll help you understand React hooks. Let's start with useState, which allows you to add state to functional components...</p>
                    </div>
                  </div>

                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Ask anything..."
                      className="w-full text-xs px-4 py-2 rounded-xl bg-gray-50 outline-none border border-gray-100"
                      readOnly
                    />
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
                      <button className="p-1 hover:bg-gray-100 rounded-full">
                        <span className="text-xs">🎤</span>
                      </button>
                      <button className="bg-blue-600 text-white p-1 rounded-full">
                        <span className="text-xs">➤</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Features */}
                <div className="grid grid-cols-4 gap-2">
                  <div className="bg-white rounded-xl p-2 text-center">
                    <span className="text-lg">💡</span>
                    <p className="text-[10px] mt-1">Ideas</p>
                  </div>
                  <div className="bg-white rounded-xl p-2 text-center">
                    <span className="text-lg">💻</span>
                    <p className="text-[10px] mt-1">Code</p>
                  </div>
                  <div className="bg-white rounded-xl p-2 text-center">
                    <span className="text-lg">📝</span>
                    <p className="text-[10px] mt-1">Write</p>
                  </div>
                  <div className="bg-white rounded-xl p-2 text-center">
                    <span className="text-lg">🎨</span>
                    <p className="text-[10px] mt-1">Create</p>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-white rounded-xl p-2 text-center">
                    <p className="text-sm font-semibold">0.5s</p>
                    <p className="text-[10px] text-gray-500">Response Time</p>
                  </div>
                  <div className="bg-white rounded-xl p-2 text-center">
                    <p className="text-sm font-semibold">99.9%</p>
                    <p className="text-[10px] text-gray-500">Accuracy</p>
                  </div>
                  <div className="bg-white rounded-xl p-2 text-center">
                    <p className="text-sm font-semibold">24/7</p>
                    <p className="text-[10px] text-gray-500">Availability</p>
                  </div>
                </div>
              </div>
            }
          />

          <ProjectCard
            title="Countify"
            description="Advanced document analysis tool for word counting, character analysis, and text statistics with PDF support."
            colorClass="bg-gradient-to-br from-purple-50 to-pink-100 text-[#1a1a1a]"
            link="https://countify.onrender.com/"
            preview={
              <div className="mt-6 space-y-3">
                {/* File Upload Area */}
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                      <span className="text-lg">📄</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-medium">report-2025.pdf</p>
                      <p className="text-[10px] text-gray-500">Analyzing...</p>
                    </div>
                    <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                      <span className="text-white text-xs">↑</span>
                    </div>
                  </div>
                  <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
                    <div className="w-2/3 h-full bg-purple-600 rounded-full"></div>
                  </div>
                </div>

                {/* Statistics Grid */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white rounded-xl p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-lg">📝</span>
                      <p className="text-xs font-medium">Content</p>
                    </div>
                    <div className="space-y-2">
                      <div>
                        <p className="text-[10px] text-gray-500">Words</p>
                        <p className="text-sm font-bold">2,394</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-500">Characters</p>
                        <p className="text-sm font-bold">15,342</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-lg">📊</span>
                      <p className="text-xs font-medium">Structure</p>
                    </div>
                    <div className="space-y-2">
                      <div>
                        <p className="text-[10px] text-gray-500">Paragraphs</p>
                        <p className="text-sm font-bold">48</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-500">Sentences</p>
                        <p className="text-sm font-bold">123</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-4 gap-2">
                  <div className="bg-white rounded-xl p-2 text-center">
                    <span className="text-lg">📥</span>
                    <p className="text-[10px] mt-1">Import</p>
                  </div>
                  <div className="bg-white rounded-xl p-2 text-center">
                    <span className="text-lg">📊</span>
                    <p className="text-[10px] mt-1">Stats</p>
                  </div>
                  <div className="bg-white rounded-xl p-2 text-center">
                    <span className="text-lg">📋</span>
                    <p className="text-[10px] mt-1">Copy</p>
                  </div>
                  <div className="bg-white rounded-xl p-2 text-center">
                    <span className="text-lg">⬇️</span>
                    <p className="text-[10px] mt-1">Export</p>
                  </div>
                </div>
              </div>
            }
          />



          <ProjectCard
            title="Pen2Print"
            description="Extract handwritten text from images in seconds with AI-powered recognition."
            colorClass="bg-[#1e1e1e] text-white"
            link="https://pen2print.netlify.app/"
            preview={
              <div className="mt-6 space-y-3">
                {/* Upload Area */}
                <div className="bg-gray-800/50 rounded-xl p-4">
                  <div className="border-2 border-dashed border-gray-600 rounded-lg p-4 flex flex-col items-center justify-center">
                    <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center mb-2">
                      📸
                    </div>
                    <p className="text-xs text-gray-400 text-center mb-1">Drop your handwritten note or</p>
                    <button className="bg-blue-600 text-xs px-3 py-1 rounded-full text-white">
                      Choose File
                    </button>
                  </div>
                </div>

                {/* Recognition Preview */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-gray-800/50 rounded-xl p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs">📄</span>
                      <p className="text-xs text-gray-400">Original</p>
                    </div>
                    <div className="h-16 bg-gray-700/50 rounded flex items-center justify-center">
                      <span className="text-xs">✍️</span>
                    </div>
                  </div>
                  <div className="bg-gray-800/50 rounded-xl p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs">💻</span>
                      <p className="text-xs text-gray-400">Converted</p>
                    </div>
                    <div className="space-y-1.5">
                      <div className="h-2 bg-gray-700 rounded-full w-full"></div>
                      <div className="h-2 bg-gray-700 rounded-full w-4/5"></div>
                      <div className="h-2 bg-gray-700 rounded-full w-2/3"></div>
                    </div>
                  </div>
                </div>

                {/* Bottom Stats */}
                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-gray-800/50 rounded-xl p-2 text-center">
                    <div className="text-lg mb-1">⚡</div>
                    <p className="text-[10px] text-gray-400">2s Average</p>
                  </div>
                  <div className="bg-gray-800/50 rounded-xl p-2 text-center">
                    <div className="text-lg mb-1">🎯</div>
                    <p className="text-[10px] text-gray-400">99% Accuracy</p>
                  </div>
                  <div className="bg-gray-800/50 rounded-xl p-2 text-center">
                    <div className="text-lg mb-1">🌍</div>
                    <p className="text-[10px] text-gray-400">10+ Languages</p>
                  </div>
                </div>
              </div>
            }
          />

                    <ProjectCard
            title="GradeWave"
            description="National Examination Results Management System for efficient result management and analysis."
            colorClass="bg-[#e5e9f0] text-[#1a1a1a]"
            link="https://gradewave.onrender.com/"
            preview={
              <div className="mt-6 space-y-3">
                {/* Performance Overview Card */}
                <div className="bg-white rounded-xl p-3 shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-sm font-medium">Performance Overview</h4>
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">2025</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-blue-50 rounded-lg p-2">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">📈</span>
                        <div>
                          <p className="text-xs text-gray-600">Pass Rate</p>
                          <p className="text-sm font-bold text-blue-700">92.5%</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-green-50 rounded-lg p-2">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">🎓</span>
                        <div>
                          <p className="text-xs text-gray-600">Graduates</p>
                          <p className="text-sm font-bold text-green-700">1,234</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-white rounded-xl p-2 text-center">
                    <div className="bg-purple-50 rounded-lg p-2 mb-1">
                      <span className="text-lg">👥</span>
                    </div>
                    <p className="text-[10px] text-gray-600">Students</p>
                    <p className="text-xs font-semibold">5,230</p>
                  </div>
                  <div className="bg-white rounded-xl p-2 text-center">
                    <div className="bg-orange-50 rounded-lg p-2 mb-1">
                      <span className="text-lg">👨‍🏫</span>
                    </div>
                    <p className="text-[10px] text-gray-600">Teachers</p>
                    <p className="text-xs font-semibold">180</p>
                  </div>
                  <div className="bg-white rounded-xl p-2 text-center">
                    <div className="bg-green-50 rounded-lg p-2 mb-1">
                      <span className="text-lg">🏫</span>
                    </div>
                    <p className="text-[10px] text-gray-600">Schools</p>
                    <p className="text-xs font-semibold">42</p>
                  </div>
                </div>

                {/* Bottom Actions Bar */}
                <div className="bg-gray-800 rounded-xl p-2.5 flex items-center justify-around">
                  <button className="flex flex-col items-center gap-1">
                    <div className="w-8 h-8 rounded-lg bg-gray-700 flex items-center justify-center text-white">
                      📊
                    </div>
                    <span className="text-[10px] text-gray-300">Analytics</span>
                  </button>
                  <button className="flex flex-col items-center gap-1">
                    <div className="w-8 h-8 rounded-lg bg-gray-700 flex items-center justify-center text-white">
                      📝
                    </div>
                    <span className="text-[10px] text-gray-300">Results</span>
                  </button>
                  <button className="flex flex-col items-center gap-1">
                    <div className="w-8 h-8 rounded-lg bg-gray-700 flex items-center justify-center text-white">
                      📱
                    </div>
                    <span className="text-[10px] text-gray-300">Reports</span>
                  </button>
                  <button className="flex flex-col items-center gap-1">
                    <div className="w-8 h-8 rounded-lg bg-gray-700 flex items-center justify-center text-white">
                      ⚡
                    </div>
                    <span className="text-[10px] text-gray-300">Quick Grade</span>
                  </button>
                </div>
              </div>
            }
          />

          <ProjectCard
            title="Trumpet Tours"
            description="Discover and book amazing travel experiences across Rwanda's most beautiful destinations."
            colorClass="bg-[#ffd700]/20 text-[#1a1a1a]"
            link="https://trumpettours.vercel.app/"
            preview={
              <div className="mt-6 space-y-3">
                {/* Featured Tour Card */}
                <div className="bg-white rounded-xl p-3 shadow-sm">
                  <div className="flex items-start gap-3">
                    <div className="w-16 h-16 bg-yellow-100 rounded-lg flex items-center justify-center text-2xl">
                      🗺️
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">Featured</span>
                      </div>
                      <h4 className="text-sm font-medium mb-1">Volcano National Park</h4>
                      <div className="flex items-center gap-3 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <span>⭐</span> 4.9
                        </span>
                        <span className="flex items-center gap-1">
                          <span>⏱️</span> 2 days
                        </span>
                        <span className="text-green-600 font-medium">$299</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-white rounded-xl p-3 text-center">
                    <span className="text-lg mb-1 block">🏞️</span>
                    <span className="text-xs">Destinations</span>
                  </div>
                  <div className="bg-white rounded-xl p-3 text-center">
                    <span className="text-lg mb-1 block">🎯</span>
                    <span className="text-xs">Activities</span>
                  </div>
                  <div className="bg-white rounded-xl p-3 text-center">
                    <span className="text-lg mb-1 block">📅</span>
                    <span className="text-xs">Dates</span>
                  </div>
                </div>

                {/* Bottom Stats */}
                <div className="bg-white/50 rounded-xl p-3">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-2xl mb-1">🌍</div>
                      <div className="text-xs">10+ Tours</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl mb-1">👥</div>
                      <div className="text-xs">500+ Guests</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl mb-1">⭐</div>
                      <div className="text-xs">4.8 Rating</div>
                    </div>
                  </div>
                </div>
              </div>
            }
          />
        </div>
      </div>
    </section>
  );
};