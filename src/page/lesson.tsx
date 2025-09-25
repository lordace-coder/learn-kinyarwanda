import { useState } from "react";
import {
  Volume2,
  Heart,
  RotateCcw,
  CheckCircle,
  X,
  Star,
  Trophy,
  ArrowRight,
  ArrowLeft,
  Zap,
  Target,
  Award,
  Sparkles,
} from "lucide-react";

const KinyarwandaLearning = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [showCelebration, setShowCelebration] = useState(false);
  const [xp, setXp] = useState(0);
  const [combo, setCombo] = useState(0);

  const lessons = [
    {
      id: 1,
      type: "translation",
      question: 'What does "Muraho" mean in English?',
      kinyarwanda: "Muraho",
      pronunciation: "/mu-ra-ho/",
      audio: "🔊",
      options: ["Hello", "Goodbye", "Thank you", "Please"],
      correct: 0,
      explanation:
        '"Muraho" is the most common greeting in Kinyarwanda, used any time of day.',
      xpReward: 10,
    },
    {
      id: 2,
      type: "audio",
      question: "Listen and select the correct translation:",
      kinyarwanda: "Bite?",
      pronunciation: "/bi-te/",
      audio: "🔊",
      options: [
        "What is this?",
        "How are you?",
        "Where are you?",
        "What time is it?",
      ],
      correct: 1,
      explanation:
        '"Bite?" is commonly used to ask "How are you?" in casual conversation.',
      xpReward: 15,
    },
    {
      id: 3,
      type: "matching",
      question: "Match the Kinyarwanda word with its meaning:",
      kinyarwanda: "Urakoze",
      pronunciation: "/u-ra-ko-ze/",
      audio: "🔊",
      options: ["Please", "Thank you", "Excuse me", "You're welcome"],
      correct: 1,
      explanation:
        '"Urakoze" means "Thank you" and is essential for polite conversation.',
      xpReward: 10,
    },
    {
      id: 4,
      type: "pronunciation",
      question: 'Which pronunciation is correct for "Mwaramutse"?',
      kinyarwanda: "Mwaramutse",
      pronunciation: "/mwa-ra-mu-tse/",
      audio: "🔊",
      options: [
        "/mwa-ra-mu-tse/",
        "/mwa-ram-ut-se/",
        "/m-war-a-mutse/",
        "/mwa-ra-mut-se/",
      ],
      correct: 0,
      explanation:
        '"Mwaramutse" means "Good morning" with emphasis on each syllable.',
      xpReward: 20,
    },
    {
      id: 5,
      type: "complete",
      question: "Complete the conversation:",
      context: 'Someone greets you with "Muraho"',
      kinyarwanda: "_____ cyane",
      options: ["Urakoze", "Muraho", "Bite", "Mwaramutse"],
      correct: 0,
      explanation:
        '"Urakoze cyane" means "Thank you very much" - a polite response.',
      xpReward: 25,
    },
  ];

  const currentLesson = lessons[currentQuestion];
  const progress = ((currentQuestion + 1) / lessons.length) * 100;

  const playAudio = () => {
    // Simulate audio playback with visual feedback
    const audioBtn = document.querySelector(".audio-btn");
    audioBtn?.classList.add("playing");
    setTimeout(() => {
      audioBtn?.classList.remove("playing");
    }, 1000);
  };

  const handleAnswerSelect = (answerIndex: number) => {
    if (showResult) return;

    setSelectedAnswer(answerIndex);
    setShowResult(true);

    if (answerIndex === currentLesson.correct) {
      setScore(score + 1);
      setStreak(streak + 1);
      setCombo(combo + 1);
      setXp(xp + currentLesson.xpReward + combo * 5);

      // Celebration effect
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 2000);
    } else {
      setHearts(Math.max(0, hearts - 1));
      setStreak(0);
      setCombo(0);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < lessons.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setSelectedAnswer(null);
      setShowResult(false);
    }
  };

  const resetLesson = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setStreak(0);
    setHearts(3);
    setXp(0);
    setCombo(0);
  };

  const getAnswerStyle = (index: number) => {
    if (!showResult) {
      return selectedAnswer === index
        ? "bg-blue-500 text-white border-blue-500 scale-105 shadow-lg transform"
        : "bg-white hover:bg-blue-50 border-gray-200 hover:border-blue-300 hover:shadow-md transform hover:-translate-y-1";
    }

    if (index === currentLesson.correct) {
      return "bg-green-500 text-white border-green-500 shadow-lg transform scale-105";
    }

    if (selectedAnswer === index && index !== currentLesson.correct) {
      return "bg-red-500 text-white border-red-500 shadow-lg";
    }

    return "bg-gray-100 text-gray-600 border-gray-200";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-200/30 rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-purple-200/30 rounded-full animate-bounce"></div>
        <div className="absolute bottom-40 left-20 w-20 h-20 bg-pink-200/30 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-28 h-28 bg-indigo-200/30 rounded-full animate-bounce"></div>
      </div>

      {/* Celebration Animation */}
      {showCelebration && (
        <div className="fixed inset-0 pointer-events-none z-50">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-ping">
            <div className="w-32 h-32 bg-yellow-400 rounded-full opacity-75"></div>
          </div>
          <div className="absolute top-1/4 left-1/4 animate-bounce">⭐</div>
          <div className="absolute top-1/3 right-1/4 animate-pulse">🎉</div>
          <div className="absolute bottom-1/3 left-1/3 animate-spin">✨</div>
          <div className="absolute bottom-1/4 right-1/3 animate-bounce">🌟</div>
        </div>
      )}

      {/* Header */}
      <div className="bg-white/90 backdrop-blur-sm border-b border-white/50 px-6 py-4 relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => window.history.back()}
              className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-all"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-gray-800">
                Basic Greetings
              </h1>
              <p className="text-sm text-gray-600">Lesson 1 of 5</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-yellow-100 px-3 py-2 rounded-full">
              <Zap className="w-4 h-4 text-yellow-600" />
              <span className="text-sm font-bold text-yellow-800">{xp} XP</span>
            </div>
            <div className="flex items-center gap-1">
              {[...Array(3)].map((_, i) => (
                <Heart
                  key={i}
                  className={`w-6 h-6 ${
                    i < hearts ? "text-red-500 fill-current" : "text-gray-300"
                  } transition-all duration-300`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600">Progress</span>
            <span className="text-sm font-semibold text-gray-800">
              {Math.round(progress)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-green-400 to-green-600 h-3 rounded-full transition-all duration-1000 ease-out relative overflow-hidden"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute inset-0 bg-white/30 animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Streak & Combo Display */}
      {(streak > 0 || combo > 1) && (
        <div className="fixed top-32 right-6 z-40 space-y-2">
          {streak > 0 && (
            <div className="bg-orange-500 text-white px-4 py-2 rounded-full shadow-lg animate-pulse">
              <div className="flex items-center gap-2">
                <span className="text-lg">🔥</span>
                <span className="font-bold">{streak} streak!</span>
              </div>
            </div>
          )}
          {combo > 1 && (
            <div className="bg-purple-500 text-white px-4 py-2 rounded-full shadow-lg animate-bounce">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                <span className="font-bold">{combo}x combo!</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Main Content */}
      <div className="px-6 py-8 relative z-10">
        <div className="max-w-2xl mx-auto">
          {/* Question Card */}
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 mb-8 border border-white/50 relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-blue-200/30 to-transparent rounded-full"></div>
            <div className="absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr from-purple-200/30 to-transparent rounded-full"></div>

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      currentLesson.type === "translation"
                        ? "bg-blue-100"
                        : currentLesson.type === "audio"
                        ? "bg-green-100"
                        : currentLesson.type === "matching"
                        ? "bg-purple-100"
                        : currentLesson.type === "pronunciation"
                        ? "bg-orange-100"
                        : "bg-pink-100"
                    }`}
                  >
                    {currentLesson.type === "translation" && (
                      <Target className="w-6 h-6 text-blue-600" />
                    )}
                    {currentLesson.type === "audio" && (
                      <Volume2 className="w-6 h-6 text-green-600" />
                    )}
                    {currentLesson.type === "matching" && (
                      <Star className="w-6 h-6 text-purple-600" />
                    )}
                    {currentLesson.type === "pronunciation" && (
                      <Volume2 className="w-6 h-6 text-orange-600" />
                    )}
                    {currentLesson.type === "complete" && (
                      <Award className="w-6 h-6 text-pink-600" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 capitalize">
                      {currentLesson.type} Exercise
                    </p>
                    <p className="text-xs text-gray-500">
                      Question {currentQuestion + 1} of {lessons.length}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-sm text-gray-600">Reward</p>
                  <p className="text-lg font-bold text-yellow-600">
                    +{currentLesson.xpReward} XP
                  </p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-gray-800 mb-6 leading-relaxed">
                {currentLesson.question}
              </h2>

              {/* Kinyarwanda Word Display */}
              <div className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl p-6 mb-8 text-white text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-white/10 animate-pulse"></div>
                <div className="relative z-10">
                  <h3 className="text-4xl font-bold mb-2">
                    {currentLesson.kinyarwanda}
                  </h3>
                  <p className="text-lg opacity-90 mb-4">
                    {currentLesson.pronunciation}
                  </p>
                  <button
                    onClick={playAudio}
                    className="audio-btn bg-white/20 hover:bg-white/30 rounded-full p-3 transition-all duration-300 hover:scale-110 playing:animate-pulse"
                  >
                    <Volume2 className="w-6 h-6" />
                  </button>
                </div>
              </div>

              {/* Context for completion exercises */}
              {currentLesson.context && (
                <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6 rounded-r-lg">
                  <p className="text-sm text-blue-800">
                    <strong>Context:</strong> {currentLesson.context}
                  </p>
                </div>
              )}

              {/* Answer Options */}
              <div className="space-y-4 mb-8">
                {currentLesson.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    disabled={showResult}
                    className={`w-full p-6 text-left rounded-2xl border-2 transition-all duration-300 ${getAnswerStyle(
                      index
                    )}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-medium">{option}</span>
                      {showResult && (
                        <div className="flex items-center">
                          {index === currentLesson.correct && (
                            <CheckCircle className="w-6 h-6 text-white ml-2" />
                          )}
                          {selectedAnswer === index &&
                            index !== currentLesson.correct && (
                              <X className="w-6 h-6 text-white ml-2" />
                            )}
                        </div>
                      )}
                    </div>
                  </button>
                ))}
              </div>

              {/* Explanation */}
              {showResult && (
                <div
                  className={`rounded-2xl p-6 mb-6 border-l-4 ${
                    selectedAnswer === currentLesson.correct
                      ? "bg-green-50 border-green-400"
                      : "bg-red-50 border-red-400"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        selectedAnswer === currentLesson.correct
                          ? "bg-green-100"
                          : "bg-red-100"
                      }`}
                    >
                      {selectedAnswer === currentLesson.correct ? (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      ) : (
                        <X className="w-5 h-5 text-red-600" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h4
                        className={`font-bold mb-2 ${
                          selectedAnswer === currentLesson.correct
                            ? "text-green-800"
                            : "text-red-800"
                        }`}
                      >
                        {selectedAnswer === currentLesson.correct
                          ? "Correct!"
                          : "Incorrect"}
                      </h4>
                      <p className="text-gray-700">
                        {currentLesson.explanation}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className="flex items-center justify-between">
                <button
                  onClick={prevQuestion}
                  disabled={currentQuestion === 0}
                  className="flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-600 rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 transition-all"
                >
                  <ArrowLeft className="w-5 h-5" />
                  Previous
                </button>

                <button
                  onClick={resetLesson}
                  className="flex items-center gap-2 px-4 py-3 bg-orange-100 text-orange-600 rounded-2xl hover:bg-orange-200 transition-all"
                >
                  <RotateCcw className="w-5 h-5" />
                  Reset
                </button>

                <button
                  onClick={nextQuestion}
                  disabled={
                    !showResult || currentQuestion === lessons.length - 1
                  }
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transform hover:-translate-y-1 transition-all"
                >
                  Next
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Score Summary */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-white/50">
            <h3 className="text-lg font-bold text-gray-800 mb-4">
              Session Progress
            </h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Trophy className="w-6 h-6 text-green-600" />
                </div>
                <p className="text-2xl font-bold text-gray-800">{score}</p>
                <p className="text-sm text-gray-600">Correct</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Star className="w-6 h-6 text-blue-600" />
                </div>
                <p className="text-2xl font-bold text-gray-800">{xp}</p>
                <p className="text-sm text-gray-600">XP Earned</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-2xl">🔥</span>
                </div>
                <p className="text-2xl font-bold text-gray-800">{streak}</p>
                <p className="text-sm text-gray-600">Best Streak</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .playing {
          animation: pulse 1s ease-in-out;
        }

        @keyframes pulse {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
        }
      `}</style>
    </div>
  );
};

export default KinyarwandaLearning;
