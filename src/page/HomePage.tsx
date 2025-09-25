import React, { useState, useEffect } from "react";
import {
  Book,
  Users,
  Trophy,
  Star,
  Play,
  Volume2,
  ChevronRight,
  Menu,
  Search,
  Heart,
  Flame,
  Target,
  CheckCircle,
  Clock,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const KinyarwandaApp = () => {
  const [activeTab, setActiveTab] = useState("home");
  const [streak, setStreak] = useState(7);
  const [progress, setProgress] = useState(65);
  const [isAnimating, setIsAnimating] = useState(false);

  const navigate = useNavigate();
  useEffect(() => {
    setIsAnimating(true);
    const timer = setTimeout(() => setIsAnimating(false), 1000);
    return () => clearTimeout(timer);
  }, [activeTab]);

  const lessons = [
    {
      id: 1,
      title: "Basic Greetings",
      subtitle: "Muraho, Bite?",
      progress: 100,
      difficulty: "Beginner",
      time: "5 min",
      completed: true,
    },
    {
      id: 2,
      title: "Family Members",
      subtitle: "Umuryango",
      progress: 80,
      difficulty: "Beginner",
      time: "8 min",
      completed: false,
    },
    {
      id: 3,
      title: "Numbers 1-10",
      subtitle: "Imibare",
      progress: 60,
      difficulty: "Beginner",
      time: "6 min",
      completed: false,
    },
    {
      id: 4,
      title: "Colors & Objects",
      subtitle: "Amabara",
      progress: 0,
      difficulty: "Intermediate",
      time: "10 min",
      completed: false,
    },
  ];

  const achievements = [
    { icon: "🔥", title: "7 Day Streak", desc: "Keep it up!", unlocked: true },
    { icon: "⭐", title: "First Lesson", desc: "Great start!", unlocked: true },
    {
      icon: "🏆",
      title: "Speed Learner",
      desc: "Complete 5 lessons in a day",
      unlocked: false,
    },
    {
      icon: "💎",
      title: "Perfect Score",
      desc: "Get 100% on any lesson",
      unlocked: true,
    },
  ];

  const HomeScreen = () => (
    <div className={`space-y-6 ${isAnimating ? "animate-fade-in" : ""}`}>
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-emerald-500 via-teal-500 to-blue-600 rounded-3xl p-8 text-white">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full transform translate-x-16 -translate-y-16"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full transform -translate-x-12 translate-y-12"></div>

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center gap-2">
              <Flame className="w-6 h-6 text-orange-300" />
              <span className="text-xl font-bold">{streak}</span>
            </div>
            <div className="flex items-center gap-2">
              <Target className="w-6 h-6 text-purple-300" />
              <span className="text-lg">{progress}%</span>
            </div>
          </div>
          <h1 className="text-3xl font-bold mb-2">Muraho! 👋</h1>
          <p className="text-lg opacity-90 mb-6">
            Ready to continue your Kinyarwanda journey?
          </p>

          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm opacity-80">Today's Progress</span>
              <span className="text-sm font-semibold">2/3 lessons</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-3">
              <div
                className="bg-white rounded-full h-3 transition-all duration-1000 ease-out"
                style={{ width: "67%" }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <button className="bg-gradient-to-br from-purple-500 to-pink-500 p-6 rounded-2xl text-white transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
          <Play className="w-8 h-8 mb-3" />
          <div className="text-left">
            <h3 className="font-bold text-lg">Continue</h3>
            <p className="text-sm opacity-80">Family Members</p>
          </div>
        </button>

        <button className="bg-gradient-to-br from-orange-500 to-red-500 p-6 rounded-2xl text-white transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
          <Volume2 className="w-8 h-8 mb-3" />
          <div className="text-left">
            <h3 className="font-bold text-lg">Practice</h3>
            <p className="text-sm opacity-80">Pronunciation</p>
          </div>
        </button>
      </div>

      {/* Recent Achievements */}
      <div className="bg-white rounded-2xl p-6 shadow-lg">
        <h2 className="text-xl font-bold text-gray-800 mb-4">
          Recent Achievements
        </h2>
        <div className="space-y-3">
          {achievements.slice(0, 2).map((achievement, index) => (
            <div
              key={index}
              className="flex items-center gap-4 p-3 bg-gray-50 rounded-xl"
            >
              <div className="text-2xl">{achievement.icon}</div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800">
                  {achievement.title}
                </h3>
                <p className="text-sm text-gray-600">{achievement.desc}</p>
              </div>
              <CheckCircle className="w-5 h-5 text-green-500" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const LessonsScreen = () => (
    <div className={`space-y-4 ${isAnimating ? "animate-fade-in" : ""}`}>
      <div className="flex items-center gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search lessons..."
            className="w-full pl-10 pr-4 py-3 bg-white rounded-2xl shadow-lg border-0 focus:ring-2 focus:ring-emerald-500 transition-all"
          />
        </div>
      </div>

      <div className="space-y-4">
        {lessons.map((lesson, _) => (
          <div
            key={lesson.id}
            onClick={() => {
              navigate("/lesson");
            }}
            className={`bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 ${
              lesson.completed ? "border-l-4 border-green-500" : ""
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-bold text-gray-800">
                    {lesson.title}
                  </h3>
                  {lesson.completed && (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  )}
                </div>
                <p className="text-emerald-600 font-medium mb-2">
                  {lesson.subtitle}
                </p>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      lesson.difficulty === "Beginner"
                        ? "bg-green-100 text-green-700"
                        : "bg-orange-100 text-orange-700"
                    }`}
                  >
                    {lesson.difficulty}
                  </span>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{lesson.time}</span>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-600">Progress</span>
                    <span className="text-sm font-semibold text-gray-800">
                      {lesson.progress}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-1000 ease-out ${
                        lesson.completed
                          ? "bg-green-500"
                          : "bg-gradient-to-r from-emerald-500 to-teal-500"
                      }`}
                      style={{ width: `${lesson.progress}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              <button className="ml-4 w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-200">
                <Play className="w-6 h-6 ml-0.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center py-8">
        <p className="text-gray-600 mb-4">More lessons coming soon!</p>
        <div className="flex justify-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
            <ChevronRight className="w-8 h-8 text-gray-400" />
          </div>
        </div>
      </div>
    </div>
  );

  const ProfileScreen = () => (
    <div className={`space-y-6 ${isAnimating ? "animate-fade-in" : ""}`}>
      {/* Profile Header */}
      <div className="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-3xl p-8 text-white text-center">
        <div className="w-24 h-24 bg-white/20 rounded-full mx-auto mb-4 flex items-center justify-center">
          <span className="text-3xl">👤</span>
        </div>
        <h1 className="text-2xl font-bold mb-2">Amahoro Learning</h1>
        <p className="opacity-90">Level 5 • Intermediate Learner</p>

        <div className="flex justify-center gap-8 mt-6">
          <div className="text-center">
            <div className="text-2xl font-bold">{streak}</div>
            <div className="text-sm opacity-80">Day Streak</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">42</div>
            <div className="text-sm opacity-80">Lessons Done</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">1,247</div>
            <div className="text-sm opacity-80">XP Points</div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <Trophy className="w-6 h-6 text-green-600" />
          </div>
          <h3 className="font-bold text-gray-800">12</h3>
          <p className="text-sm text-gray-600">Achievements</p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <Star className="w-6 h-6 text-blue-600" />
          </div>
          <h3 className="font-bold text-gray-800">4.8</h3>
          <p className="text-sm text-gray-600">Avg Score</p>
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-white rounded-2xl p-6 shadow-lg">
        <h2 className="text-xl font-bold text-gray-800 mb-4">
          All Achievements
        </h2>
        <div className="grid grid-cols-2 gap-4">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className={`p-4 rounded-xl text-center transition-all duration-300 ${
                achievement.unlocked
                  ? "bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-200 hover:shadow-lg"
                  : "bg-gray-50 opacity-50"
              }`}
            >
              <div className="text-3xl mb-2">{achievement.icon}</div>
              <h3
                className={`font-semibold text-sm ${
                  achievement.unlocked ? "text-gray-800" : "text-gray-500"
                }`}
              >
                {achievement.title}
              </h3>
              <p
                className={`text-xs mt-1 ${
                  achievement.unlocked ? "text-gray-600" : "text-gray-400"
                }`}
              >
                {achievement.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Learning Streak */}
      <div className="bg-white rounded-2xl p-6 shadow-lg">
        <h2 className="text-xl font-bold text-gray-800 mb-4">
          Learning Streak
        </h2>
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            {[...Array(7)].map((_, i) => (
              <div
                key={i}
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  i < streak
                    ? "bg-gradient-to-br from-orange-400 to-red-500 text-white"
                    : "bg-gray-100 text-gray-400"
                }`}
              >
                {i < streak ? "🔥" : "○"}
              </div>
            ))}
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-gray-800">{streak}</div>
            <div className="text-sm text-gray-600">days</div>
          </div>
        </div>
      </div>
    </div>
  );

  const tabs = [
    { id: "home", label: "Home", icon: Book },
    { id: "lessons", label: "Lessons", icon: Play },
    { id: "profile", label: "Profile", icon: Users },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200 px-6 py-4 sticky top-0 z-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">K</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">Kinyarwanda</h1>
              <p className="text-sm text-gray-600">Learn with joy</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
              <Heart className="w-5 h-5 text-red-500" />
            </button>
            <button className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
              <Menu className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 py-6 pb-24">
        {activeTab === "home" && <HomeScreen />}
        {activeTab === "lessons" && <LessonsScreen />}
        {activeTab === "profile" && <ProfileScreen />}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-t border-gray-200 px-6 py-4">
        <div className="flex items-center justify-around">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center gap-1 py-2 px-4 rounded-2xl transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-lg transform scale-110"
                    : "text-gray-600 hover:text-emerald-600"
                }`}
              >
                <Icon
                  className={`w-6 h-6 ${isActive ? "animate-bounce" : ""}`}
                />
                <span className="text-xs font-medium">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
      `}</style>
    </div>
  );
};

export default KinyarwandaApp;
