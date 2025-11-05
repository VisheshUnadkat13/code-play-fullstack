// import React, { useState, useEffect, useCallback, useMemo } from 'react';
// import { motion } from 'framer-motion';
// import { Database, ListChecks, Code, BookOpen, Filter, ArrowLeft, Send } from 'lucide-react';
// import Editor from '@monaco-editor/react';
// import axios from 'axios'; 

// // --- Configuration and API Endpoints ---
// const BASE_API_URL = 'http://localhost:3001/api/sql';
// const ALL_CHALLENGES_ENDPOINT = `${BASE_API_URL}/all`; 

// // Helper function for a robust fetch (using axios)
// const fetchChallenges = async (url) => {
//     try {
//         const response = await axios.get(url);
//         return response.data;
//     } catch (err) {
//         console.error("Error fetching challenges:", err);
//         throw new Error(`Failed to load data from the backend. Check the API URL and server status: ${url}`);
//     }
// };

// const SqlMiniGame = () => {
//     // State for Challenge Selection
//     const [allChallenges, setAllChallenges] = useState([]); // All data fetched from API
//     const [selectedChallengeId, setSelectedChallengeId] = useState(null); // ID of the currently active challenge
//     const [selectedChallenge, setSelectedChallenge] = useState(null); // Full data of the active challenge
//     const [isLoading, setIsLoading] = useState(true);
//     const [error, setError] = useState(null);

//     // State for Filtering
//     const [selectedDifficulty, setSelectedDifficulty] = useState('All');
//     const [selectedCategory, setSelectedCategory] = useState('All');

//     // State for Game/Execution
//     const [userQuery, setUserQuery] = useState('');
//     const [runResult, setRunResult] = useState(null); // Stores result of query check
//     const [isSubmitting, setIsSubmitting] = useState(false);

//     // Dynamic Filter Options
//     const difficulties = useMemo(() => {
//         const unique = [...new Set(allChallenges.map(c => c.difficulty))].filter(Boolean);
//         return ['All', ...unique].sort();
//     }, [allChallenges]);

//     const categories = useMemo(() => {
//         const unique = [...new Set(allChallenges.map(c => c.category))].filter(Boolean);
//         return ['All', ...unique].sort();
//     }, [allChallenges]);

//     // --- Initial Data Fetching Effect (Runs ONCE) ---
//     useEffect(() => {
//         const loadInitialData = async () => {
//             setIsLoading(true);
//             try {
//                 const data = await fetchChallenges(ALL_CHALLENGES_ENDPOINT);
//                 setAllChallenges(data || []);
//                 setError(null);
//             } catch (err) {
//                 setError(err.message);
//             } finally {
//                 setIsLoading(false);
//             }
//         };
//         loadInitialData();
//     }, []);

//     // --- Filtering Logic ---
//     const filteredChallenges = useMemo(() => {
//         let filtered = allChallenges;

//         if (selectedDifficulty !== 'All') {
//             filtered = filtered.filter(c => c.difficulty === selectedDifficulty);
//         }

//         if (selectedCategory !== 'All') {
//             filtered = filtered.filter(c => c.category === selectedCategory);
//         }

//         return filtered;
//     }, [allChallenges, selectedDifficulty, selectedCategory]);

//     // --- Challenge Detail Loader ---
//     useEffect(() => {
//         if (selectedChallengeId) {
//             const challenge = allChallenges.find(c => c.id === selectedChallengeId);
//             setSelectedChallenge(challenge);
//             // Initialize editor with expected query or a common placeholder
//             setUserQuery(challenge?.expectedQuery || 'SELECT * FROM table_name;'); 
//             setRunResult(null); // Reset result when a new challenge is selected
//         }
//     }, [selectedChallengeId, allChallenges]);

//     // --- Handlers ---

//     const handleRunQuery = useCallback(async () => {
//         if (!userQuery.trim() || !selectedChallenge) return;
        
//         // This process would typically involve sending userQuery, tableSchema, and expectedOutput 
//         // to a secure backend endpoint for actual SQL execution and result comparison.
        
//         setIsSubmitting(true);
//         setRunResult(null);

//         // Simulate network delay and backend processing
//         await new Promise(resolve => setTimeout(resolve, 1500)); 

//         // Mock Validation: Check if the user's query exactly matches the expected query (ignoring extra whitespace)
//         const userQueryNormalized = userQuery.replace(/\s+/g, ' ').trim().toUpperCase();
//         const expectedQueryNormalized = selectedChallenge.expectedQuery.replace(/\s+/g, ' ').trim().toUpperCase();

//         const isCorrect = userQueryNormalized === expectedQueryNormalized;
        
//         setRunResult({
//             success: isCorrect,
//             message: isCorrect 
//                 ? `Success! Query matched the expected solution. You earned ${selectedChallenge.xpReward} XP!`
//                 : "Incorrect Query. Your query did not match the expected solution.",
//             mockOutput: isCorrect ? selectedChallenge.expectedOutput : '[] (Mock Failed Output/Data mismatch)'
//         });

//         setIsSubmitting(false);
//     }, [userQuery, selectedChallenge]);

//     const handleBack = () => {
//         setSelectedChallengeId(null);
//         setSelectedChallenge(null);
//     };

//     // --- Render Components ---

//     const FilterSelect = ({ label, value, options, onChange }) => (
//         <div className="flex items-center space-x-2">
//             <label className="text-sm font-medium text-gray-400">{label}:</label>
//             <select
//                 value={value}
//                 onChange={onChange}
//                 className="px-3 py-2 bg-white/5 border border-purple-500/20 rounded-lg text-white text-sm focus:ring-purple-500 focus:border-purple-500 transition-colors"
//             >
//                 {options.map(option => (
//                     <option key={option} value={option} className="bg-gray-800">
//                         {option}
//                     </option>
//                 ))}
//             </select>
//         </div>
//     );


//     // --- View 1: Challenge List ---
//     const ChallengeListView = () => {
//         if (filteredChallenges.length === 0 && !isLoading) {
//             return (
//                 <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
//                     <p className="text-gray-400">No SQL challenges found matching the selected filters. Please adjust the filters.</p>
//                 </div>
//             );
//         }

//         return (
//             <div className="p-4 sm:p-8">
//                 <h2 className="text-3xl font-extrabold text-white mb-6 border-b border-purple-700 pb-3 flex items-center space-x-3">
//                     <Database className="w-8 h-8 text-purple-400"/>
//                     <span>SQL Mini Games ({filteredChallenges.length})</span>
//                 </h2>

//                 {/* Filters Row */}
//                 <motion.div 
//                     initial={{ opacity: 0, y: 10 }} 
//                     animate={{ opacity: 1, y: 0 }} 
//                     transition={{ duration: 0.3 }}
//                     className="flex flex-wrap items-center space-x-4 mb-8 bg-white/5 p-4 rounded-xl border border-purple-500/10"
//                 >
//                     <Filter className="w-5 h-5 text-gray-400"/>
//                     <FilterSelect 
//                         label="Difficulty" 
//                         value={selectedDifficulty} 
//                         options={difficulties} 
//                         onChange={(e) => setSelectedDifficulty(e.target.value)} 
//                     />
//                     <FilterSelect 
//                         label="Category" 
//                         value={selectedCategory} 
//                         options={categories} 
//                         onChange={(e) => setSelectedCategory(e.target.value)} 
//                     />
//                 </motion.div>

//                 {/* Challenge Cards */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                     {filteredChallenges.map(challenge => (
//                         <motion.div 
//                             key={challenge.id}
//                             initial={{ opacity: 0, scale: 0.95 }}
//                             animate={{ opacity: 1, scale: 1 }}
//                             transition={{ duration: 0.2 }}
//                             onClick={() => setSelectedChallengeId(challenge.id)}
//                             className="p-5 bg-gray-800 rounded-xl shadow-lg hover:shadow-purple-500/50 hover:ring-2 hover:ring-purple-500 transition-all duration-300 cursor-pointer flex flex-col justify-between"
//                         >
//                             <h3 className="text-xl font-semibold text-purple-300 mb-2 truncate">{challenge.title}</h3>
//                             <p className="text-gray-400 text-sm flex-grow mb-3 line-clamp-2">{challenge.description}</p>
//                             <div className="flex justify-between items-center text-xs pt-2 border-t border-gray-700">
//                                 <span className={`px-2 py-1 rounded-full font-medium ${
//                                     challenge.difficulty === 'Hard' ? 'bg-red-900/50 text-red-300' :
//                                     challenge.difficulty === 'Medium' ? 'bg-yellow-900/50 text-yellow-300' :
//                                     'bg-green-900/50 text-green-300'
//                                 }`}>
//                                     {challenge.difficulty}
//                                 </span>
//                                 <div className="flex space-x-2 items-center">
//                                     <span className="bg-blue-900/50 text-blue-300 px-2 py-1 rounded-full">{challenge.category}</span>
//                                     <span className="text-gray-400 font-mono">{challenge.xpReward} XP</span>
//                                 </div>
//                             </div>
//                         </motion.div>
//                     ))}
//                 </div>
//             </div>
//         );
//     };


//     // --- View 2: Challenge Detail ---
//     const ChallengeDetailView = () => {
//         if (!selectedChallenge) return null; // Should not happen

//         return (
//             <motion.div 
//                 key={selectedChallenge.id}
//                 initial={{ opacity: 0, x: 50 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 transition={{ duration: 0.5 }}
//                 className="p-4 sm:p-8 space-y-8"
//             >
//                 <button 
//                     onClick={handleBack} 
//                     className="text-purple-400 hover:text-purple-300 transition-colors duration-200 flex items-center mb-4 text-sm font-medium"
//                 >
//                     <ArrowLeft className="h-4 w-4 mr-1" />
//                     Back to Challenge List
//                 </button>
                
//                 {/* Main Content Grid */}
//                 <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
//                     {/* Column 1: Description, Schema, and Hints (1/3 Width) */}
//                     <div className="lg:col-span-1 space-y-8">
                        
//                         {/* Description & Question */}
//                         <div className="bg-white/5 p-6 rounded-xl border border-purple-500/20 shadow-xl">
//                             <h2 className="text-2xl font-bold text-white mb-2">{selectedChallenge.title}</h2>
//                             <p className="text-gray-400 text-sm mb-4">{selectedChallenge.description}</p>
//                             <h3 className="text-lg font-semibold text-purple-300 mt-2">The Goal (Question):</h3>
//                             <p className="text-lg text-yellow-300 font-mono p-3 bg-gray-900 rounded-lg mt-2 whitespace-pre-wrap">{selectedChallenge.question}</p>
//                         </div>
                        
//                         {/* Schema and Hints */}
//                         <div className="bg-white/5 p-6 rounded-xl border border-purple-500/20 shadow-xl">
//                             <h3 className="text-lg font-bold text-white mb-3 flex items-center space-x-2"><ListChecks className="w-5 h-5"/><span>Table Schema</span></h3>
//                             <pre className="bg-gray-900 p-3 rounded-lg text-green-400 text-sm whitespace-pre-wrap overflow-auto max-h-48 font-mono">
//                                 {selectedChallenge.tableSchema || "// Schema definition not provided."}
//                             </pre>
                            
//                             {selectedChallenge.hints?.length > 0 && (
//                                 <div className="mt-4">
//                                     <h4 className="text-md font-semibold text-gray-400 mb-2">Hints:</h4>
//                                     <ul className="list-disc list-inside text-gray-500 text-sm pl-2 space-y-1">
//                                         {selectedChallenge.hints.map((hint, index) => (
//                                             <li key={index}>{hint}</li>
//                                         ))}
//                                     </ul>
//                                 </div>
//                             )}
//                         </div>
//                     </div>

//                     {/* Column 2: Query Editor and Result Panel (2/3 Width) */}
//                     <div className="lg:col-span-2 space-y-8">
                        
//                         {/* SQL Editor */}
//                         <div className="bg-white/5 rounded-xl border border-purple-500/20 shadow-xl">
//                             <div className="p-4 border-b border-gray-700 flex items-center justify-between">
//                                 <h3 className="text-xl font-bold text-white flex items-center space-x-2"><Code className="w-5 h-5"/><span>SQL Editor</span></h3>
//                                 <button
//                                     onClick={handleRunQuery}
//                                     disabled={isSubmitting || !userQuery.trim()}
//                                     className={`flex items-center space-x-2 px-6 py-2 rounded-lg font-bold text-white transition-all duration-300 transform active:scale-98 shadow-md ${
//                                         isSubmitting || !userQuery.trim()
//                                             ? 'bg-gray-600 cursor-not-allowed'
//                                             : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 shadow-purple-500/50'
//                                     }`}
//                                 >
//                                     <Send className="w-4 h-4"/>
//                                     <span>{isSubmitting ? 'Running...' : 'Run Query & Submit'}</span>
//                                 </button>
//                             </div>
                            
//                             <div className="h-96">
//                                 <Editor
//                                     height="100%"
//                                     language="sql"
//                                     theme="vs-dark"
//                                     value={userQuery}
//                                     onChange={setUserQuery}
//                                     options={{
//                                         minimap: { enabled: false },
//                                         fontSize: 14,
//                                         lineNumbers: 'on',
//                                         automaticLayout: true,
//                                         padding: { top: 16 },
//                                     }}
//                                 />
//                             </div>
//                         </div>

//                         {/* Result Panel */}
//                         <div className="bg-white/5 p-6 rounded-xl border border-purple-500/20 shadow-xl">
//                             <h3 className="text-xl font-bold text-white mb-3 border-b border-gray-700 pb-2 flex items-center space-x-2">
//                                 <BookOpen className="w-5 h-5"/><span>Query Result & Explanation</span>
//                             </h3>
                            
//                             {runResult && (
//                                 <motion.div 
//                                     initial={{ opacity: 0, y: 10 }} 
//                                     animate={{ opacity: 1, y: 0 }} 
//                                     transition={{ duration: 0.3 }}
//                                     className={`p-4 rounded-lg mb-4 ${runResult.success ? 'bg-green-900/40 border-l-4 border-green-500' : 'bg-red-900/40 border-l-4 border-red-500'}`}
//                                 >
//                                     <p className={`font-bold ${runResult.success ? 'text-green-300' : 'text-red-300'}`}>{runResult.message}</p>
                                    
//                                     {/* Show explanation only on success */}
//                                     {runResult.success && (
//                                         <div className="mt-3">
//                                             <h4 className="text-md font-semibold text-gray-300">Detailed Explanation:</h4>
//                                             <p className="text-gray-400 text-sm whitespace-pre-wrap">{selectedChallenge.explanation || 'No detailed explanation provided.'}</p>
//                                         </div>
//                                     )}
//                                 </motion.div>
//                             )}
                            
//                             <h4 className="text-md font-semibold text-gray-400 mb-1">Mock Result Set:</h4>
//                             <pre className="bg-gray-900 p-3 rounded-lg text-gray-200 text-sm whitespace-pre-wrap overflow-auto max-h-48 font-mono">
//                                 {runResult?.mockOutput || 'The output of your query (simulated as JSON/data structure) will appear here upon execution.'}
//                             </pre>
//                         </div>
//                     </div>
//                 </div>
//             </motion.div>
//         );
//     };

//     // --- Main Component Render ---
//     if (isLoading) {
//         return (
//             <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-white min-h-screen flex items-center justify-center">
//                 <div className="animate-spin w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full mx-auto mb-4"></div>
//                 <p className="text-gray-400 ml-4">Connecting to Spring Boot backend and loading SQL challenges...</p>
//             </div>
//         );
//     }

//     if (error) {
//         return (
//             <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-white">
//                 <div className="p-8 bg-red-900/30 rounded-xl border border-red-500/50">
//                     <XCircle className="w-8 h-8 text-red-500 mx-auto mb-4" />
//                     <p className="text-red-400 font-semibold mb-2">API Error</p>
//                     <p className="text-sm break-all text-red-300">{error}</p>
//                     <p className="mt-4 text-gray-400 text-sm">Please ensure your Spring Boot server is running and accessible at `http://localhost:3001`.</p>
//                 </div>
//             </div>
//         );
//     }

//     return (
//         <div className="min-h-screen bg-gray-950 text-white">
//             {selectedChallengeId ? <ChallengeDetailView /> : <ChallengeListView />}
//         </div>
//     );
// };

// export default SqlMiniGame;




import React, { useState, useEffect, useCallback } from 'react';

// --- Configuration ---
// The base URL for your Spring Boot backend
const API_BASE_URL = 'http://localhost:8080/api/sql';

// --- Utility Components ---
// Defined inside the file as per the single-file mandate for clarity

const LoadingIndicator = () => (
  <div className="flex items-center justify-center p-8">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div>
    <p className="ml-4 text-gray-300">Loading challenges...</p>
  </div>
);

const ErrorDisplay = ({ message }) => (
  <div className="p-4 bg-red-900/50 border border-red-700 text-red-300 rounded-lg shadow-md">
    <p className="font-bold">Error:</p>
    <p>{message}</p>
    <p className="mt-2 text-sm">Please ensure the backend is running at {API_BASE_URL} and check CORS settings.</p>
  </div>
);

const ChallengeCard = ({ challenge, onSelect }) => (
  <div 
    key={challenge.id} 
    className="bg-gray-800 p-5 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer border border-transparent hover:border-purple-500 transform hover:scale-[1.02]"
    onClick={() => onSelect(challenge.id)}
  >
    <h3 className="text-xl font-bold text-purple-400 mb-2">{challenge.title || `Challenge #${challenge.id}`}</h3>
    <p className="text-gray-400 line-clamp-2">{challenge.description || 'No description available.'}</p>
    <button className="mt-4 text-sm text-green-400 hover:text-green-300 font-semibold flex items-center">
      Start Challenge
      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
    </button>
  </div>
);

// --- Main Page Component ---

const SqlMiniGame = () => {
  // We define the type structure for mock data, typically this would be typed in TypeScript
  const [questions, setQuestions] = useState([]);
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 1. Fetch all SQL questions on initial load
  useEffect(() => {
    const fetchQuestions = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(API_BASE_URL);
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        // Assuming data is an array of SqlMinigGame objects
        setQuestions(data);
      } catch (err) {
        setError(err.message);
        console.error("Failed to fetch questions:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchQuestions();
  }, []);

  // 2. Fetch details for a specific question by ID
  const fetchQuestionDetails = useCallback(async (id) => {
    setLoading(true);
    setSelectedQuestion(null);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/${id}`);
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const data = await response.json();
      // Assuming the backend returns Optional<SqlMinigGame> or the game object itself
      setSelectedQuestion(data || null); 
    } catch (err) {
      setError(err.message);
      console.error(`Failed to fetch details for ID ${id}:`, err);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSelectChallenge = (id) => {
    fetchQuestionDetails(id);
  };
  
  const handleBack = () => {
      setSelectedQuestion(null);
      setError(null);
  }

  // --- Render Views ---

  const renderChallengeList = () => (
    <div className="p-8">
      <h2 className="text-3xl font-extrabold text-white mb-6 border-b border-gray-700 pb-3">
        Select a SQL Challenge
      </h2>
      {loading && <LoadingIndicator />}
      {error && <ErrorDisplay message={error} />}
      {!loading && !error && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {questions.length === 0 ? (
            <p className="text-gray-400 col-span-full">No challenges found. Please check your backend data.</p>
          ) : (
            questions.map(challenge => (
              <ChallengeCard 
                key={challenge.id} 
                challenge={challenge} 
                onSelect={handleSelectChallenge} 
              />
            ))
          )}
        </div>
      )}
    </div>
  );

  const renderChallengeDetail = () => (
    <div className="p-8">
      <button 
        onClick={handleBack}
        className="text-purple-400 hover:text-purple-300 mb-6 flex items-center transition-colors font-semibold"
      >
        <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
        Back to Challenge List
      </button>

      {loading && <LoadingIndicator />}
      {error && <ErrorDisplay message={error} />}

      {!loading && !error && selectedQuestion ? (
        <div className="bg-gray-800 p-6 rounded-xl shadow-2xl border border-purple-700">
          <h2 className="text-3xl font-extrabold text-green-400 mb-4">
            {selectedQuestion.title || 'Challenge Details'}
          </h2>
          <p className="text-gray-400 text-sm mb-4">Challenge ID: {selectedQuestion.id}</p>
          
          <div className="bg-gray-700/50 p-4 rounded-lg">
            <h3 className="text-xl font-semibold text-white mb-2">Goal:</h3>
            <p className="text-gray-300 leading-relaxed">
              {selectedQuestion.description || 'Detailed challenge description goes here...'}
            </p>
          </div>
          
          {/* Mock SQL Editor Area */}
          <div className="mt-8">
            <h3 className="text-xl font-semibold text-white mb-3">Your SQL Query:</h3>
            <textarea
              rows="5"
              className="w-full p-4 bg-gray-900 border border-green-600 rounded-lg text-yellow-300 font-mono focus:ring-2 focus:ring-green-500 focus:outline-none transition-colors"
              placeholder={`-- Write your SQL query for Challenge #${selectedQuestion.id} here...`}
              defaultValue="SELECT * FROM users;"
            />
            <button className="mt-4 px-6 py-3 bg-green-600 rounded-xl text-white font-bold hover:bg-green-700 transition-colors shadow-lg">
                Run Query
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
  
  // --- Component Structure ---

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans p-4">
      <div className="max-w-6xl mx-auto py-8">
        <header className="text-center mb-10">
          <h1 className="text-5xl font-extrabold text-purple-500">
            <span className="text-green-400">SQL</span> Mini-Game Hub
          </h1>
          <p className="text-lg text-gray-400 mt-2">Powered by Spring Boot & React</p>
        </header>

        <div className="bg-gray-800/80 rounded-2xl shadow-2xl overflow-hidden border border-gray-700">
          {selectedQuestion ? renderChallengeDetail() : renderChallengeList()}
        </div>
      </div>
    </div>
  );
};

export default SqlMiniGame;




