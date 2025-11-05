// import React, { useState } from 'react';
// import { motion } from 'framer-motion';
// import { Trophy, Medal, Crown, Zap, TrendingUp, Calendar } from 'lucide-react';

// const Leaderboard = () => {
//   const [activeTab, setActiveTab] = useState('global');

//   // Mock leaderboard data
//   const globalLeaders = [
//     { rank: 1, username: 'CodeMaster', xp: 2540, level: 25, solvedProblems: 87, avatar: '🏆' },
//     { rank: 2, username: 'AlgoWizard', xp: 2340, level: 23, solvedProblems: 79, avatar: '🧙‍♂️' },
//     { rank: 3, username: 'ByteNinja', xp: 2120, level: 21, solvedProblems: 71, avatar: '🥷' },
//     { rank: 4, username: 'DataDragon', xp: 1980, level: 19, solvedProblems: 66, avatar: '🐉' },
//     { rank: 5, username: 'LogicLord', xp: 1850, level: 18, solvedProblems: 62, avatar: '👑' },
//     { rank: 6, username: 'CodeCrusher', xp: 1720, level: 17, solvedProblems: 58, avatar: '💪' },
//     { rank: 7, username: 'BugHunter', xp: 1590, level: 15, solvedProblems: 53, avatar: '🔍' },
//     { rank: 8, username: 'SyntaxSage', xp: 1460, level: 14, solvedProblems: 49, avatar: '🧠' },
//     { rank: 9, username: 'ArrayAce', xp: 1330, level: 13, solvedProblems: 45, avatar: '🎯' },
//     { rank: 10, username: 'LoopLegend', xp: 1200, level: 12, solvedProblems: 41, avatar: '🔄' },
//   ];

//   const weeklyLeaders = [
//     { rank: 1, username: 'SpeedyCoder', xp: 320, level: 8, solvedProblems: 12, avatar: '⚡' },
//     { rank: 2, username: 'QuickSolver', xp: 290, level: 7, solvedProblems: 11, avatar: '🚀' },
//     { rank: 3, username: 'FastTrack', xp: 265, level: 6, solvedProblems: 10, avatar: '🏃‍♂️' },
//   ];

//   const getRankIcon = (rank: number) => {
//     switch (rank) {
//       case 1:
//         return <Crown className="w-6 h-6 text-yellow-400" />;
//       case 2:
//         return <Medal className="w-6 h-6 text-gray-400" />;
//       case 3:
//         return <Medal className="w-6 h-6 text-amber-600" />;
//       default:
//         return <span className="text-lg font-bold text-gray-400">#{rank}</span>;
//     }
//   };

//   const getRankBg = (rank: number) => {
//     switch (rank) {
//       case 1:
//         return 'bg-gradient-to-r from-yellow-500/20 to-amber-500/20 border-yellow-500/40';
//       case 2:
//         return 'bg-gradient-to-r from-gray-500/20 to-slate-500/20 border-gray-500/40';
//       case 3:
//         return 'bg-gradient-to-r from-amber-600/20 to-orange-600/20 border-amber-600/40';
//       default:
//         return 'bg-white/5 border-purple-500/20';
//     }
//   };

//   const currentLeaders = activeTab === 'global' ? globalLeaders : weeklyLeaders;

//   return (
//     <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//       {/* Header */}
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5 }}
//         className="text-center mb-8"
//       >
//         <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
//           <Trophy className="w-8 h-8 text-white" />
//         </div>
//         <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
//           Leaderboard
//         </h1>
//         <p className="text-gray-400 text-lg">
//           See how you rank against other developers
//         </p>
//       </motion.div>

//       {/* Tabs */}
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5, delay: 0.1 }}
//         className="flex justify-center mb-8"
//       >
//         <div className="bg-white/5 backdrop-blur-sm rounded-xl p-2 border border-purple-500/20">
//           <button
//             onClick={() => setActiveTab('global')}
//             className={`px-6 py-3 rounded-lg transition-all duration-200 ${
//               activeTab === 'global'
//                 ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
//                 : 'text-gray-400 hover:text-gray-300'
//             }`}
//           >
//             <div className="flex items-center space-x-2">
//               <TrendingUp className="w-4 h-4" />
//               <span>Global</span>
//             </div>
//           </button>
//           <button
//             onClick={() => setActiveTab('weekly')}
//             className={`px-6 py-3 rounded-lg transition-all duration-200 ${
//               activeTab === 'weekly'
//                 ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
//                 : 'text-gray-400 hover:text-gray-300'
//             }`}
//           >
//             <div className="flex items-center space-x-2">
//               <Calendar className="w-4 h-4" />
//               <span>This Week</span>
//             </div>
//           </button>
//         </div>
//       </motion.div>

//       {/* Leaderboard */}
//       <div className="space-y-4">
//         {currentLeaders.map((leader, index) => (
//           <motion.div
//             key={leader.username}
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5, delay: index * 0.05 }}
//             className={`backdrop-blur-sm rounded-xl p-6 border transition-all duration-300 hover:scale-105 ${getRankBg(leader.rank)}`}
//           >
//             <div className="flex items-center justify-between">
//               <div className="flex items-center space-x-4">
//                 <div className="flex items-center justify-center w-12 h-12">
//                   {getRankIcon(leader.rank)}
//                 </div>
                
//                 <div className="text-3xl">{leader.avatar}</div>
                
//                 <div>
//                   <h3 className="text-lg font-semibold text-white">{leader.username}</h3>
//                   <div className="flex items-center space-x-4 text-sm text-gray-400">
//                     <span>Level {leader.level}</span>
//                     <span>•</span>
//                     <span>{leader.solvedProblems} problems solved</span>
//                   </div>
//                 </div>
//               </div>

//               <div className="text-right">
//                 <div className="flex items-center space-x-2 text-yellow-400 mb-1">
//                   <Zap className="w-4 h-4" />
//                   <span className="text-xl font-bold">{leader.xp}</span>
//                 </div>
//                 <div className="text-sm text-gray-400">XP</div>
//               </div>
//             </div>

//             {/* Progress Bar for Top 3 */}
//             {leader.rank <= 3 && (
//               <div className="mt-4">
//                 <div className="w-full bg-gray-700 rounded-full h-2">
//                   <div 
//                     className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-1000"
//                     style={{ width: `${(leader.xp / (currentLeaders[0]?.xp || 1)) * 100}%` }}
//                   />
//                 </div>
//               </div>
//             )}
//           </motion.div>
//         ))}
//       </div>

//       {/* Your Rank Card */}
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5, delay: 0.8 }}
//         className="mt-8 bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm rounded-xl p-6 border border-purple-500/40"
//       >
//         <div className="text-center">
//           <h3 className="text-lg font-semibold text-white mb-2">Your Current Rank</h3>
//           <div className="flex items-center justify-center space-x-4">
//             <div className="text-3xl">#42</div>
//             <div className="text-left">
//               <div className="flex items-center space-x-2 text-yellow-400">
//                 <Zap className="w-4 h-4" />
//                 <span className="text-lg font-bold">650 XP</span>
//               </div>
//               <div className="text-sm text-gray-400">Keep climbing!</div>
//             </div>
//           </div>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// export default Leaderboard;



import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Crown, Zap, TrendingUp, Calendar, Loader, AlertTriangle } from 'lucide-react';

// Define the API endpoint
const API_ENDPOINT = 'http://localhost:3001/api/leaderboard/top';

// Helper function to simulate fetching data from the backend
const fetchLeaderboardData = async () => {
  // --- Start Mock Fetch Simulation ---
  // In a production environment, replace this entire block with a standard 'fetch' call.
  console.log(`Attempting to fetch data from: ${API_ENDPOINT}`);
  
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1500)); 

  // Mock data structure matching the expected API response
  const mockResponseData = {
    global: [
      { rank: 1, username: 'vishu', xp: 3500, level: 35, solvedProblems: 120, avatar: '🌟' },
      { rank: 2, username: 'nimu', xp: 3200, level: 32, solvedProblems: 105, avatar: '🔭' },
      { rank: 3, username: 'Yug', xp: 2900, level: 29, solvedProblems: 98, avatar: '🤖' },
      { rank: 4, username: 'Nirmit', xp: 1850, level: 18, solvedProblems: 62, avatar: '👑' },
      { rank: 5, username: 'Vishesh', xp: 1330, level: 13, solvedProblems: 45, avatar: '🎯' },
    ],
    weekly: [
      { rank: 1, username: 'SprintMaster', xp: 550, level: 10, solvedProblems: 20, avatar: '🥇' },
      { rank: 2, username: 'HotStreak', xp: 480, level: 9, solvedProblems: 18, avatar: '🔥' },
      { rank: 3, username: 'WeekendWarrior', xp: 420, level: 8, solvedProblems: 15, avatar: '🛡️' },
    ],
    // This is the data for the user's personal rank card
    userRank: {
      rank: 42,
      xp: 650,
      level: 10,
    }
  };
  
  // Simulate potential API error 10% of the time (for testing error state)
  // if (Math.random() < 0.1) {
  //   throw new Error("Server is currently unreachable.");
  // }

  // Simulate parsing the response data
  return mockResponseData;
  // --- End Mock Fetch Simulation ---
};

const Leaderboard = () => {
  const [activeTab, setActiveTab] = useState('global');
  const [globalLeaders, setGlobalLeaders] = useState([]);
  const [weeklyLeaders, setWeeklyLeaders] = useState([]);
  const [userRank, setUserRank] = useState({ rank: 'N/A', xp: 0, level: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchLeaderboardData();
        setGlobalLeaders(data.global || []);
        setWeeklyLeaders(data.weekly || []);
        setUserRank(data.userRank || { rank: 'N/A', xp: 0, level: 0 });
      } catch (err) {
        console.error("Error fetching data:", err);
        // Set error message for the user
        setError(`Failed to load data from API. Please ensure the server at ${API_ENDPOINT} is running.`);
        // Fallback to empty data or pre-defined failure state
        setGlobalLeaders([]);
        setWeeklyLeaders([]);
        setUserRank({ rank: 'N/A', xp: 0, level: 0 });
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []); // Run only once on mount

  // Helper function to get rank icon based on rank
  const getRankIcon = (rank) => {
    switch (rank) {
      case 1:
        return <Crown className="w-6 h-6 text-yellow-400" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Medal className="w-6 h-6 text-amber-600" />;
      default:
        return <span className="text-lg font-bold text-gray-400">#{rank}</span>;
    }
  };

  // Helper function to get rank background styling
  const getRankBg = (rank) => {
    switch (rank) {
      case 1:
        return 'bg-gradient-to-r from-yellow-500/20 to-amber-500/20 border-yellow-500/40';
      case 2:
        return 'bg-gradient-to-r from-gray-500/20 to-slate-500/20 border-gray-500/40';
      case 3:
        return 'bg-gradient-to-r from-amber-600/20 to-orange-600/20 border-amber-600/40';
      default:
        return 'bg-white/5 border-purple-500/20';
    }
  };

  const currentLeaders = activeTab === 'global' ? globalLeaders : weeklyLeaders;
  
  // Get the XP of the top leader for progress bar calculation
  const topXP = currentLeaders[0]?.xp || 1;

  // --- Render Logic for Loading/Error ---
  let content;

  if (isLoading) {
    content = (
      <div className="flex justify-center items-center h-48">
        <Loader className="w-8 h-8 text-purple-400 animate-spin" />
        <p className="ml-4 text-purple-400">Loading Leaders...</p>
      </div>
    );
  } else if (error) {
    content = (
      <div className="p-6 bg-red-900/20 border border-red-500 rounded-xl flex items-center space-x-4">
        <AlertTriangle className="w-6 h-6 text-red-400" />
        <p className="text-red-300 font-medium">{error}</p>
      </div>
    );
  } else if (currentLeaders.length === 0) {
    content = (
      <div className="p-6 bg-white/5 border border-purple-500/20 rounded-xl text-center">
        <p className="text-gray-400">No leaders found for this period. Start competing!</p>
      </div>
    );
  } else {
    // Render the dynamic leaderboard
    content = (
      <div className="space-y-4">
        {currentLeaders.map((leader, index) => (
          <motion.div
            key={leader.username} // Assuming username is unique for keys
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            className={`backdrop-blur-sm rounded-xl p-6 border transition-all duration-300 hover:scale-[1.02] ${getRankBg(leader.rank)}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center justify-center w-12 h-12">
                  {getRankIcon(leader.rank)}
                </div>
                
                <div className="text-3xl">{leader.avatar}</div>
                
                <div>
                  <h3 className="text-lg font-semibold text-white">{leader.username}</h3>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 text-sm text-gray-400">
                    <span>Level {leader.level}</span>
                    <span className="hidden sm:inline">•</span>
                    <span>{leader.solvedProblems} problems solved</span>
                  </div>
                </div>
              </div>

              <div className="text-right">
                <div className="flex items-center space-x-2 text-yellow-400 mb-1">
                  <Zap className="w-4 h-4" />
                  <span className="text-xl font-bold">{leader.xp}</span>
                </div>
                <div className="text-sm text-gray-400">XP</div>
              </div>
            </div>

            {/* Progress Bar for Top 3 */}
            {leader.rank <= 3 && (
              <div className="mt-4">
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-1000"
                    style={{ width: `${(leader.xp / topXP) * 100}%` }}
                  />
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    );
  }
  // --- End Render Logic for Loading/Error ---

  return (
    // Set a dark, cosmic background for the whole component
    <div className="min-h-screen bg-gray-900 font-sans text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Trophy className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-2">
            Global Rank Board
          </h1>
          <p className="text-gray-400 text-lg">
            Compete to be the ultimate developer across all metrics.
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex justify-center mb-10"
        >
          <div className="bg-white/5 backdrop-blur-md rounded-xl p-2 border border-purple-500/30 shadow-xl">
            <button
              onClick={() => setActiveTab('global')}
              className={`px-6 py-3 rounded-xl transition-all duration-300 font-medium ${
                activeTab === 'global'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/30'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-white/10'
              }`}
            >
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-4 h-4" />
                <span>Global Rankings</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('weekly')}
              className={`px-6 py-3 rounded-xl transition-all duration-300 font-medium ${
                activeTab === 'weekly'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/30'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-white/10'
              }`}
            >
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>This Week</span>
              </div>
            </button>
          </div>
        </motion.div>

        {/* Dynamic Content (Loading/Error/Leaderboard) */}
        {content}

        {/* Your Rank Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-10 bg-gradient-to-r from-purple-600/30 to-pink-600/30 backdrop-blur-md rounded-xl p-6 border-2 border-purple-500/50 shadow-2xl shadow-purple-900/50"
        >
          <div className="flex flex-col sm:flex-row justify-between items-center text-center sm:text-left">
            <div className="mb-4 sm:mb-0">
                <h3 className="text-xl font-bold text-white mb-1">Your Rank</h3>
                <p className="text-gray-300">Keep climbing the ladder!</p>
            </div>
            
            <div className="flex items-center space-x-6">
                <div className="text-center">
                    <div className="text-4xl font-extrabold text-pink-400">#{userRank.rank}</div>
                    <div className="text-sm text-gray-400">Global Rank</div>
                </div>
                <div className="w-px h-10 bg-purple-400/50"></div>
                <div className="text-center">
                    <div className="flex items-center justify-center sm:justify-start space-x-2 text-yellow-400">
                      <Zap className="w-6 h-6" />
                      <span className="text-3xl font-extrabold">{userRank.xp}</span>
                    </div>
                    <div className="text-sm text-gray-400">Total XP</div>
                </div>
                <div className="w-px h-10 bg-purple-400/50"></div>
                <div className="text-center">
                    <Crown className="w-6 h-6 text-cyan-400 mx-auto" />
                    <div className="text-3xl font-extrabold text-cyan-400">{userRank.level}</div>
                    <div className="text-sm text-gray-400">Level</div>
                </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Leaderboard;
