// import React, { useState, useEffect, useCallback } from 'react';
// import { motion } from 'framer-motion';
// import { BookOpen, Zap, CheckCircle, Lock, PlayCircle, Loader, AlertTriangle, Lightbulb } from 'lucide-react';

// // --- MOCK API DATA AND FETCH FUNCTION ---
// const PROJECT_API_ENDPOINT = '/api/project/1';
// const PROGRESS_API_ENDPOINT = '/api/progress/user/1/project/1';

// const mockProject = {
//     id: 1,
//     title: "Build a Simple Counter Component (React)",
//     description: "Master essential React concepts like state management and event handling by building a functional counter.",
//     totalLevels: 5,
//     levels: [
//         { id: 101, levelNumber: 1, title: "Initial State & Display", instruction: "Create the component and initialize a state variable 'count' to 0. Display the current count value in the UI.", hints: ["Use useState(0)"], xpReward: 50, testScript: "Test for initial count display." },
//         { id: 102, levelNumber: 2, title: "Implement Increment", instruction: "Add a button labeled 'Increment' that calls a handler function to increase the count by 1.", hints: ["Define an onClick handler.", "Use the setCount function."], xpReward: 75, testScript: "Test for count > 0 after click." },
//         { id: 103, levelNumber: 3, title: "Implement Decrement", instruction: "Add a 'Decrement' button. Ensure the count never drops below zero.", hints: ["Add a conditional check before decreasing the count."], xpReward: 100, testScript: "Test count remains >= 0." },
//         { id: 104, levelNumber: 4, title: "Reset Functionality", instruction: "Add a 'Reset' button that instantly sets the count back to 0.", hints: ["Set state back to the initial value."], xpReward: 125, testScript: "Test count resets to 0." },
//         { id: 105, levelNumber: 5, title: "Styling and Finish", instruction: "Apply basic CSS (Tailwind classes) to make the buttons and display visually appealing.", hints: ["Use bg-*, text-*, and shadow-* classes."], xpReward: 150, testScript: "Final aesthetic review." },
//     ]
// };

// const mockUserProgress = {
//     levelUnlocked: 3, // User is currently working on level 3
//     completedLevels: [1, 2], // Levels 1 and 2 are completed
// };

// // Simulated dynamic fetch (replace with actual fetch to your server)
// const fetchData = async () => {
//     // Simulate network delay
//     await new Promise(resolve => setTimeout(resolve, 800)); 
    
//     // In a real application, you would fetch both project and progress separately
//     // const projectResponse = await fetch(PROJECT_API_ENDPOINT);
//     // const progressResponse = await fetch(PROGRESS_API_ENDPOINT);
    
//     // const projectData = await projectResponse.json();
//     // const progressData = await progressResponse.json();

//     return {
//         project: mockProject,
//         progress: mockUserProgress
//     };
// };
// // --- END MOCK API DATA AND FETCH FUNCTION ---

// // Custom hook to handle state and logic
// const useProjectGame = () => {
//     const [projectData, setProjectData] = useState(null);
//     const [progress, setProgress] = useState(null);
//     const [activeLevel, setActiveLevel] = useState(null);
//     const [isLoading, setIsLoading] = useState(true);
//     const [error, setError] = useState(null);
//     const [code, setCode] = useState('// Your solution code here...\n\nfunction Counter() {\n  // ... implement logic\n}');

//     useEffect(() => {
//         const loadGame = async () => {
//             setIsLoading(true);
//             setError(null);
//             try {
//                 const data = await fetchData();
                
//                 setProjectData(data.project);
//                 setProgress(data.progress);
                
//                 // Set the initial active level to the one the user unlocked
//                 const initialLevel = data.project.levels.find(l => l.levelNumber === data.progress.levelUnlocked);
//                 setActiveLevel(initialLevel || data.project.levels[0]); // Fallback to level 1
//             } catch (err) {
//                 console.error("Error loading game data:", err);
//                 setError("Failed to load project or user progress data.");
//             } finally {
//                 setIsLoading(false);
//             }
//         };
//         loadGame();
//     }, []);

//     // Function to handle simulated code submission and level unlock
//     const handleSubmitCode = useCallback(() => {
//         if (!activeLevel || !projectData || !progress) return;

//         // 1. Simulate Test Success
//         // In a real app, this would be an API call to run the test script and update the backend
        
//         const nextLevelNumber = activeLevel.levelNumber + 1;
//         const totalLevels = projectData.totalLevels;
        
//         // 2. Update local progress state
//         const newCompletedLevels = [...progress.completedLevels, activeLevel.levelNumber];
        
//         let newLevelUnlocked = progress.levelUnlocked;
//         let nextActiveLevel = activeLevel;

//         if (nextLevelNumber <= totalLevels) {
//             newLevelUnlocked = nextLevelNumber;
//             // Find and set the next level as active
//             nextActiveLevel = projectData.levels.find(l => l.levelNumber === nextLevelNumber);
//         } else {
//             // Project completed! Keep the last level active.
//             newLevelUnlocked = totalLevels + 1; // Mark as fully complete
//         }

//         setProgress(prev => ({
//             ...prev,
//             levelUnlocked: newLevelUnlocked,
//             completedLevels: newCompletedLevels
//         }));
        
//         setActiveLevel(nextActiveLevel);

//         // Reset code editor for the next level (optional)
//         setCode('// New challenge awaits! Write your code here...');

//     }, [activeLevel, projectData, progress]);

//     // Function to determine level status
//     const getLevelStatus = (levelNumber) => {
//         if (!progress) return 'locked';
//         if (progress.completedLevels.includes(levelNumber)) return 'completed';
//         if (levelNumber === progress.levelUnlocked) return 'unlocked';
//         return 'locked';
//     };

//     return {
//         projectData,
//         progress,
//         activeLevel,
//         isLoading,
//         error,
//         code,
//         setCode,
//         handleSubmitCode,
//         getLevelStatus,
//         setActiveLevel
//     };
// };

// const ProjectGame = () => {
//     const { 
//         projectData, 
//         progress, 
//         activeLevel, 
//         isLoading, 
//         error, 
//         code, 
//         setCode, 
//         handleSubmitCode, 
//         getLevelStatus, 
//         setActiveLevel 
//     } = useProjectGame();

//     const isProjectComplete = progress && projectData && progress.completedLevels.length === projectData.totalLevels;

//     // --- Loading and Error States ---
//     if (isLoading) {
//         return (
//             <div className="min-h-screen bg-gray-900 flex justify-center items-center font-sans">
//                 <Loader className="w-10 h-10 text-purple-400 animate-spin" />
//                 <p className="ml-4 text-purple-400 text-xl">Loading Project...</p>
//             </div>
//         );
//     }

//     if (error) {
//         return (
//             <div className="min-h-screen bg-gray-900 p-8 flex justify-center font-sans">
//                 <div className="max-w-4xl w-full p-6 bg-red-900/20 border border-red-500 rounded-xl flex flex-col items-center space-y-3 text-center">
//                     <AlertTriangle className="w-8 h-8 text-red-400" />
//                     <p className="text-red-300 font-bold text-lg">System Error</p>
//                     <p className="text-red-400 text-sm">{error}</p>
//                 </div>
//             </div>
//         );
//     }

//     if (!projectData) return null; // Should be covered by error/loading, but safety check

//     // --- Level Item Component ---
//     const LevelItem = ({ level, status, isActive }) => {
//         const isLocked = status === 'locked';
//         const isCompleted = status === 'completed';

//         const statusStyles = {
//             completed: 'bg-green-700/30 border-green-500/50 text-green-300 hover:bg-green-700/50',
//             unlocked: 'bg-purple-700/30 border-purple-500/50 text-purple-300 hover:bg-purple-700/50',
//             locked: 'bg-gray-800/30 border-gray-700/50 text-gray-500 cursor-not-allowed',
//         };

//         const activeStyles = isActive 
//             ? 'ring-4 ring-pink-500/50 scale-[1.03] shadow-lg shadow-pink-500/20' 
//             : '';

//         const handleClick = () => {
//             if (!isLocked) {
//                 setActiveLevel(level);
//             }
//         };

//         return (
//             <motion.div
//                 layout
//                 initial={{ opacity: 0, y: 10 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.3 }}
//                 className={`flex items-center space-x-4 p-4 rounded-xl transition-all duration-300 mb-2 ${statusStyles[status]} ${activeStyles}`}
//                 onClick={handleClick}
//             >
//                 <div className="flex-shrink-0">
//                     {isCompleted && <CheckCircle className="w-6 h-6 text-green-400" />}
//                     {isLocked && <Lock className="w-6 h-6 text-gray-500" />}
//                     {status === 'unlocked' && <PlayCircle className="w-6 h-6 text-purple-400" />}
//                 </div>
//                 <div className="flex-grow">
//                     <p className="text-sm font-semibold flex items-center">
//                         Level {level.levelNumber}: {level.title}
//                     </p>
//                     <div className="text-xs text-gray-400 flex items-center space-x-2 mt-1">
//                         <Zap className="w-3 h-3 text-yellow-400" />
//                         <span>{level.xpReward} XP</span>
//                     </div>
//                 </div>
//             </motion.div>
//         );
//     };

//     // --- Main Render ---
//     return (
//         <div className="min-h-screen bg-gray-900 font-sans text-white p-4 sm:p-8">
//             <div className="max-w-6xl mx-auto">
//                 {/* Project Header */}
//                 <motion.div
//                     initial={{ opacity: 0, y: -20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 0.5 }}
//                     className="mb-8 p-6 bg-gray-800/50 rounded-xl border border-gray-700/50 shadow-xl"
//                 >
//                     <div className="flex items-center space-x-4 mb-2">
//                         <BookOpen className="w-8 h-8 text-purple-400" />
//                         <h1 className="text-3xl font-bold text-white">{projectData.title}</h1>
//                     </div>
//                     <p className="text-gray-400 mt-2">{projectData.description}</p>
//                     <div className="mt-4 flex space-x-4 text-sm font-medium">
//                         <span className="text-purple-300">{progress.completedLevels.length} / {projectData.totalLevels} Levels Completed</span>
//                         {isProjectComplete && (
//                              <span className="text-green-400 font-bold flex items-center">
//                                 <Trophy className="w-4 h-4 mr-1" /> Project Complete!
//                              </span>
//                         )}
//                     </div>
//                 </motion.div>

//                 {/* Main Content: Sidebar + Level Editor */}
//                 <div className="flex flex-col lg:flex-row lg:space-x-8">
                    
//                     {/* Level Selector Sidebar (Left) */}
//                     <motion.div
//                         initial={{ opacity: 0, x: -20 }}
//                         animate={{ opacity: 1, x: 0 }}
//                         transition={{ duration: 0.5, delay: 0.2 }}
//                         className="lg:w-1/3 mb-8 lg:mb-0"
//                     >
//                         <h2 className="text-xl font-semibold mb-4 text-gray-300">Project Timeline</h2>
//                         <div className="p-4 bg-gray-800 rounded-xl border border-purple-500/20 shadow-lg">
//                             {projectData.levels.map((level) => (
//                                 <LevelItem 
//                                     key={level.id}
//                                     level={level}
//                                     status={getLevelStatus(level.levelNumber)}
//                                     isActive={activeLevel && activeLevel.id === level.id}
//                                 />
//                             ))}
//                         </div>
//                     </motion.div>

//                     {/* Level Details & Code Editor (Right) */}
//                     <motion.div
//                         initial={{ opacity: 0, x: 20 }}
//                         animate={{ opacity: 1, x: 0 }}
//                         transition={{ duration: 0.5, delay: 0.2 }}
//                         className="lg:w-2/3"
//                     >
//                         {activeLevel ? (
//                             <div className="p-6 bg-gray-800 rounded-xl border border-pink-500/20 shadow-lg space-y-6">
//                                 {/* Level Title and Instructions */}
//                                 <div className="border-b border-gray-700 pb-4">
//                                     <h2 className="text-2xl font-bold text-pink-400 mb-2">
//                                         Level {activeLevel.levelNumber}: {activeLevel.title}
//                                     </h2>
//                                     <p className="text-gray-300">{activeLevel.instruction}</p>
//                                 </div>

//                                 {/* Hints (Hidden by default, can be toggled) */}
//                                 {activeLevel.hints && activeLevel.hints.length > 0 && (
//                                     <details className="bg-white/5 p-4 rounded-lg cursor-pointer transition duration-200 hover:bg-white/10">
//                                         <summary className="font-semibold text-yellow-400 flex items-center space-x-2">
//                                             <Lightbulb className="w-4 h-4" />
//                                             <span>Show Hints ({activeLevel.hints.length})</span>
//                                         </summary>
//                                         <ul className="list-disc list-inside text-sm text-gray-400 mt-2 ml-4 space-y-1">
//                                             {activeLevel.hints.map((hint, i) => <li key={i}>{hint}</li>)}
//                                         </ul>
//                                     </details>
//                                 )}

//                                 {/* Code Editor Area (Simulated) */}
//                                 <div>
//                                     <label className="block text-sm font-medium text-gray-300 mb-2">Your Code Editor (JSX/JS)</label>
//                                     <textarea
//                                         value={code}
//                                         onChange={(e) => setCode(e.target.value)}
//                                         className="w-full h-64 p-4 font-mono text-sm bg-gray-900 border border-gray-700 rounded-lg text-white resize-none focus:ring-2 focus:ring-purple-500 outline-none"
//                                         placeholder="// Start coding here..."
//                                     />
//                                 </div>
                                
//                                 {/* Action Buttons */}
//                                 <div className="flex justify-end space-x-4">
//                                     <button
//                                         onClick={() => console.log(activeLevel.testScript)}
//                                         className="px-6 py-3 rounded-xl text-sm font-medium text-purple-300 border border-purple-500/50 hover:bg-purple-900/50 transition duration-200"
//                                     >
//                                         Run Test Script
//                                     </button>
                                    
//                                     {getLevelStatus(activeLevel.levelNumber) !== 'completed' && (
//                                         <motion.button
//                                             whileHover={{ scale: 1.05 }}
//                                             whileTap={{ scale: 0.98 }}
//                                             onClick={handleSubmitCode}
//                                             disabled={getLevelStatus(activeLevel.levelNumber) === 'locked'}
//                                             className={`px-8 py-3 rounded-xl font-bold text-white transition duration-300 shadow-lg ${
//                                                 getLevelStatus(activeLevel.levelNumber) === 'locked'
//                                                     ? 'bg-gray-500/50 cursor-not-allowed'
//                                                     : 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 shadow-purple-500/40'
//                                             }`}
//                                         >
//                                             Submit Code & Unlock Next Level
//                                         </motion.button>
//                                     )}

//                                     {getLevelStatus(activeLevel.levelNumber) === 'completed' && (
//                                         <div className="px-8 py-3 rounded-xl font-bold text-green-700 bg-green-200/50 border border-green-500 flex items-center space-x-2">
//                                             <CheckCircle className="w-5 h-5" />
//                                             <span>Level Complete!</span>
//                                         </div>
//                                     )}
//                                 </div>
//                             </div>
//                         ) : (
//                             <div className="text-center p-12 bg-gray-800/50 rounded-xl text-gray-400">
//                                 Select an unlocked level from the timeline to begin.
//                             </div>
//                         )}
//                     </motion.div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default ProjectGame;




// import React, { useState, useEffect, useCallback } from 'react';
// import { motion } from 'framer-motion';
// import { BookOpen, Zap, CheckCircle, Lock, PlayCircle, Loader, AlertTriangle, Lightbulb, Code, Trophy } from 'lucide-react';

// // --- CONFIGURATION: Available Languages ---
// const LANGUAGES = [
//     { name: 'React (Frontend)', value: 'react', icon: '⚛️', color: 'text-cyan-400' },
//     { name: 'Next.js (Fullstack)', value: 'nextjs', icon: '▲', color: 'text-white' },
//     { name: 'HTML/CSS/JS', value: 'htmljs', icon: '🌐', color: 'text-orange-400' },
//     { name: 'Spring Boot (Backend)', value: 'spring', icon: '🍃', color: 'text-green-400' },
//     { name: 'Python (Django)', value: 'django', icon: '🐍', color: 'text-blue-400' },
//     { name: 'C# (.NET)', value: 'csharp', icon: '🔷', color: 'text-purple-400' },
//     { name: 'Ruby (on Rails)', value: 'ruby', icon: '💎', color: 'text-red-400' },
// ];

// const getCodePlaceholder = (language) => {
//     switch (language) {
//         case 'spring':
//             return '// Start writing your Java/Kotlin controller here...\n\n@RestController\npublic class TaskController {\n  // ... implement CRUD logic\n}';
//         case 'django':
//             return '# Start writing your Python view here...\n\nfrom django.shortcuts import render\n\ndef login_view(request):\n    # ... implement authentication logic\n';
//         case 'htmljs':
//             return '<!-- Start writing your HTML structure and inline JS/CSS here -->\n\n<!DOCTYPE html>\n<html lang="en">\n<head>\n    <title>Simple Page</title>\n</head>\n<body>\n    <h1>Hello World</h1>\n    <script>\n        // Your JavaScript logic\n    </script>\n</body>\n</html>';
//         case 'csharp':
//             return '// Start writing your C# class here...\n\nnamespace ProjectBuilder\n{\n    public class UserService\n    {\n        public List<string> GetUsers() => new List<string> { "Alice", "Bob" };\n    }\n}';
//         case 'ruby':
//             return '# Start writing your Ruby class or method here...\n\nclass BlogPost\n  def title\n    "My First Post"\n  end\nend';
//         case 'nextjs':
//             return '// Start writing your Next.js component (TypeScript/JS) here...\n\nexport default function HomePage() {\n  return (\n    <div className="p-4">\n        <h1>Next.js Dashboard</h1>\n    </div>\n  );\n}';
//         case 'react':
//         default:
//             return '// Your solution code here...\n\nfunction Counter() {\n  // ... implement React logic\n}';
//     }
// };

// // --- MOCK API DATA AND FETCH FUNCTION ---

// // Helper function to generate mock levels
// const genericLevels = (count, baseTitle, language, startId) => Array.from({ length: count }).map((_, i) => ({
//     id: startId + i + 1,
//     levelNumber: i + 1,
//     title: `${baseTitle} - Step ${i + 1}`,
//     instruction: `Implement the core logic for step ${i + 1} of the ${language} project.`,
//     hints: [`Consult official ${language} documentation.`],
//     xpReward: 50 + i * 25,
//     testScript: `Automated test for Level ${i + 1}`,
// }));

// const getMockProject = (language) => {
//     // Detailed data for the React project
//     const reactLevels = [
//         { id: 101, levelNumber: 1, title: "Initial State & Display", instruction: "Create the component and initialize a state variable 'count' to 0. Display the current count value in the UI.", hints: ["Use useState(0)"], xpReward: 50, testScript: "Test for initial count display." },
//         { id: 102, levelNumber: 2, title: "Implement Increment", instruction: "Add a button labeled 'Increment' that calls a handler function to increase the count by 1.", hints: ["Define an onClick handler.", "Use the setCount function."], xpReward: 75, testScript: "Test for count > 0 after click." },
//         { id: 103, levelNumber: 3, title: "Implement Decrement", instruction: "Add a 'Decrement' button. Ensure the count never drops below zero.", hints: ["Add a conditional check before decreasing the count."], xpReward: 100, testScript: "Test count remains >= 0." },
//         { id: 104, levelNumber: 4, title: "Reset Functionality", instruction: "Add a 'Reset' button that instantly sets the count back to 0.", hints: ["Set state back to the initial value."], xpReward: 125, testScript: "Test count resets to 0." },
//         { id: 105, levelNumber: 5, title: "Styling and Finish", instruction: "Apply basic CSS (Tailwind classes) to make the buttons and display visually appealing.", hints: ["Use bg-*, text-*, and shadow-* classes."], xpReward: 150, testScript: "Final aesthetic review." },
//     ];
    
//     switch (language) {
//         case 'nextjs':
//             return {
//                 id: 4,
//                 title: "Build a Simple Blog with Routing (Next.js)",
//                 description: "Implement dynamic routing, data fetching (mocked), and component structure in Next.js.",
//                 totalLevels: 4,
//                 levels: genericLevels(4, "Next.js Core Setup", language, 400),
//             };
//         case 'htmljs':
//             return {
//                 id: 5,
//                 title: "Create a Vanilla JavaScript To-Do List",
//                 description: "Master DOM manipulation by building a responsive To-Do list using pure HTML, CSS, and JavaScript.",
//                 totalLevels: 5,
//                 levels: genericLevels(5, "DOM Manipulation", language, 500),
//             };
//         case 'csharp':
//             return {
//                 id: 6,
//                 title: "Develop a C# Console Application",
//                 description: "Write a small C# application to handle file input/output and simple data processing.",
//                 totalLevels: 3,
//                 levels: genericLevels(3, "C# Logic & IO", language, 600),
//             };
//         case 'ruby':
//             return {
//                 id: 7,
//                 title: "Build a Simple Class Structure (Ruby)",
//                 description: "Define a set of Ruby classes with inheritance and method definitions to model a library system.",
//                 totalLevels: 3,
//                 levels: genericLevels(3, "Ruby Object Modeling", language, 700),
//             };
//         case 'spring':
//             return {
//                 id: 2,
//                 title: "Build a Simple Task Management REST API (Spring Boot)",
//                 description: "Create a basic CRUD endpoint for a 'Task' resource, focusing on controller, service, and repository layers.",
//                 totalLevels: 4,
//                 levels: genericLevels(4, "API Endpoint Setup", language, 200),
//             };
//         case 'django':
//             return {
//                 id: 3,
//                 title: "Create a Blog Post Listing App (Django)",
//                 description: "Implement Model, View, and Template logic to display a list of mock blog posts from a database.",
//                 totalLevels: 3,
//                 levels: genericLevels(3, "MVT Pattern Implementation", language, 300),
//             };
//         case 'react':
//         default:
//             return {
//                 id: 1,
//                 title: "Build a Simple Counter Component (React)",
//                 description: "Master essential React concepts like state management and event handling by building a functional counter.",
//                 totalLevels: 5,
//                 levels: reactLevels,
//             };
//     }
// };

// const mockUserProgress = {
//     // Progress starts fresh for a new project/language
//     levelUnlocked: 1, 
//     completedLevels: [], 
// };

// // Simulated dynamic fetch that depends on the selected language
// const fetchData = async (language) => {
//     // Simulate network delay
//     await new Promise(resolve => setTimeout(resolve, 800)); 
    
//     // In a real application, you would use 'language' to fetch the correct Project entity
//     // and the user's specific progress for that project.

//     return {
//         project: getMockProject(language),
//         progress: mockUserProgress
//     };
// };
// // --- END MOCK API DATA AND FETCH FUNCTION ---

// // Custom hook to handle state and logic
// const useProjectGame = () => {
//     const [selectedLanguage, setSelectedLanguage] = useState(LANGUAGES[0].value);
//     const [projectData, setProjectData] = useState(null);
//     const [progress, setProgress] = useState(null);
//     const [activeLevel, setActiveLevel] = useState(null);
//     const [isLoading, setIsLoading] = useState(true);
//     const [error, setError] = useState(null);
//     const [code, setCode] = useState(getCodePlaceholder(LANGUAGES[0].value));

//     // Effect to load game data whenever the language changes
//     useEffect(() => {
//         const loadGame = async (language) => {
//             setIsLoading(true);
//             setError(null);
//             // Reset code state when switching projects/languages
//             setCode(getCodePlaceholder(language)); 
            
//             try {
//                 // Simulate fetching project data based on the language
//                 const data = await fetchData(language);
                
//                 setProjectData(data.project);
//                 setProgress(data.progress);
                
//                 // Set the initial active level to the unlocked one (Level 1 for a new project)
//                 const initialLevel = data.project.levels.find(l => l.levelNumber === data.progress.levelUnlocked);
//                 setActiveLevel(initialLevel || data.project.levels[0]); 
//             } catch (err) {
//                 console.error("Error loading game data:", err);
//                 setError("Failed to load project or user progress data.");
//             } finally {
//                 setIsLoading(false);
//             }
//         };
//         loadGame(selectedLanguage);
//     }, [selectedLanguage]); // Dependency on selectedLanguage

//     // Function to handle simulated code submission and level unlock
//     const handleSubmitCode = useCallback(() => {
//         if (!activeLevel || !projectData || !progress) return;

//         // --- SIMULATION OF CODE TESTING AND PROGRESS UPDATE ---
        
//         const nextLevelNumber = activeLevel.levelNumber + 1;
//         const totalLevels = projectData.totalLevels;
        
//         // 2. Update local progress state
//         const newCompletedLevels = [...progress.completedLevels, activeLevel.levelNumber];
        
//         let newLevelUnlocked = progress.levelUnlocked;
//         let nextActiveLevel = activeLevel;

//         if (nextLevelNumber <= totalLevels) {
//             newLevelUnlocked = nextLevelNumber;
//             // Find and set the next level as active
//             nextActiveLevel = projectData.levels.find(l => l.levelNumber === nextLevelNumber);
//         } else {
//             // Project completed! 
//             newLevelUnlocked = totalLevels + 1; 
//         }

//         setProgress(prev => ({
//             ...prev,
//             levelUnlocked: newLevelUnlocked,
//             completedLevels: newCompletedLevels
//         }));
        
//         setActiveLevel(nextActiveLevel);

//         // Reset code editor for the next level
//         setCode(getCodePlaceholder(selectedLanguage));

//     }, [activeLevel, projectData, progress, selectedLanguage]);

//     // Function to determine level status
//     const getLevelStatus = (levelNumber) => {
//         if (!progress) return 'locked';
//         if (progress.completedLevels.includes(levelNumber)) return 'completed';
//         if (levelNumber === progress.levelUnlocked) return 'unlocked';
//         return 'locked';
//     };

//     return {
//         selectedLanguage,
//         setSelectedLanguage,
//         projectData,
//         progress,
//         activeLevel,
//         isLoading,
//         error,
//         code,
//         setCode,
//         handleSubmitCode,
//         getLevelStatus,
//         setActiveLevel
//     };
// };

// // --- ProjectGame Component ---

// const ProjectGame = () => {
//     const { 
//         selectedLanguage,
//         setSelectedLanguage,
//         projectData, 
//         progress, 
//         activeLevel, 
//         isLoading, 
//         error, 
//         code, 
//         setCode, 
//         handleSubmitCode, 
//         getLevelStatus, 
//         setActiveLevel 
//     } = useProjectGame();

//     const currentLang = LANGUAGES.find(l => l.value === selectedLanguage);
//     const isProjectComplete = progress && projectData && progress.completedLevels.length === projectData.totalLevels;

//     // --- Language Selector Component ---
//     const LanguageSelector = () => (
//         <div className="flex flex-wrap gap-3 mb-8">
//             <h2 className="text-xl font-bold text-gray-300 w-full mb-2 flex items-center space-x-2">
//                 <Code className="w-5 h-5 text-purple-400" />
//                 <span>Choose Your Project Language:</span>
//             </h2>
//             {LANGUAGES.map((lang) => (
//                 <motion.button
//                     key={lang.value}
//                     onClick={() => setSelectedLanguage(lang.value)}
//                     whileHover={{ scale: 1.05 }}
//                     whileTap={{ scale: 0.95 }}
//                     className={`flex items-center space-x-2 px-4 py-2 rounded-full font-semibold transition-all duration-200 shadow-md text-sm ${
//                         selectedLanguage === lang.value
//                             ? 'bg-purple-600 border border-purple-400 text-white shadow-purple-500/50'
//                             : 'bg-gray-700 hover:bg-gray-600 border border-gray-600 text-gray-300'
//                     }`}
//                 >
//                     <span className={`text-lg ${lang.color}`}>{lang.icon}</span>
//                     <span>{lang.name}</span>
//                 </motion.button>
//             ))}
//         </div>
//     );

//     // --- Loading and Error States ---
//     if (isLoading) {
//         return (
//             <div className="min-h-screen bg-gray-900 flex justify-center items-center font-sans">
//                 <Loader className="w-10 h-10 text-purple-400 animate-spin" />
//                 <p className="ml-4 text-purple-400 text-xl">Loading Project ({currentLang?.name || '...'})</p>
//             </div>
//         );
//     }

//     if (error) {
//         return (
//             <div className="min-h-screen bg-gray-900 p-8 flex justify-center font-sans">
//                 <div className="max-w-4xl w-full p-6 bg-red-900/20 border border-red-500 rounded-xl flex flex-col items-center space-y-3 text-center">
//                     <AlertTriangle className="w-8 h-8 text-red-400" />
//                     <p className="text-red-300 font-bold text-lg">System Error</p>
//                     <p className="text-red-400 text-sm">{error}</p>
//                 </div>
//             </div>
//         );
//     }

//     // --- Level Item Component ---
//     const LevelItem = ({ level, status, isActive }) => {
//         const isLocked = status === 'locked';
//         const isCompleted = status === 'completed';

//         const statusStyles = {
//             completed: 'bg-green-700/30 border-green-500/50 text-green-300 hover:bg-green-700/50',
//             unlocked: 'bg-purple-700/30 border-purple-500/50 text-purple-300 hover:bg-purple-700/50',
//             locked: 'bg-gray-800/30 border-gray-700/50 text-gray-500 cursor-not-allowed',
//         };

//         const activeStyles = isActive 
//             ? 'ring-4 ring-pink-500/50 scale-[1.03] shadow-lg shadow-pink-500/20' 
//             : '';

//         const handleClick = () => {
//             if (!isLocked) {
//                 setActiveLevel(level);
//             }
//         };

//         return (
//             <motion.div
//                 layout
//                 initial={{ opacity: 0, y: 10 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.3 }}
//                 className={`flex items-center space-x-4 p-4 rounded-xl transition-all duration-300 mb-2 ${statusStyles[status]} ${activeStyles}`}
//                 onClick={handleClick}
//             >
//                 <div className="flex-shrink-0">
//                     {isCompleted && <CheckCircle className="w-6 h-6 text-green-400" />}
//                     {isLocked && <Lock className="w-6 h-6 text-gray-500" />}
//                     {status === 'unlocked' && <PlayCircle className="w-6 h-6 text-purple-400" />}
//                 </div>
//                 <div className="flex-grow">
//                     <p className="text-sm font-semibold flex items-center">
//                         Level {level.levelNumber}: {level.title}
//                     </p>
//                     <div className="text-xs text-gray-400 flex items-center space-x-2 mt-1">
//                         <Zap className="w-3 h-3 text-yellow-400" />
//                         <span>{level.xpReward} XP</span>
//                     </div>
//                 </div>
//             </motion.div>
//         );
//     };

//     // --- Main Render ---
//     return (
//         <div className="min-h-screen bg-gray-900 font-sans text-white p-4 sm:p-8">
//             <div className="max-w-6xl mx-auto">
//                 <LanguageSelector />

//                 {/* Project Header */}
//                 <motion.div
//                     initial={{ opacity: 0, y: -20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 0.5 }}
//                     className="mb-8 p-6 bg-purple-500/50 rounded-xl border border-gray-700/50 shadow-xl"
//                 >
//                     <div className="flex items-center space-x-4 mb-2">
//                         <BookOpen className="w-8 h-8 text-purple-400" />
//                         <h1 className="text-3xl font-bold text-white">{projectData.title}</h1>
//                     </div>
//                     <p className="text-gray-400 mt-2">{projectData.description}</p>
//                     <div className="mt-4 flex space-x-4 text-sm font-medium">
//                         <span className="text-purple-300">{progress.completedLevels.length} / {projectData.totalLevels} Levels Completed</span>
//                         {isProjectComplete && (
//                              <span className="text-green-400 font-bold flex items-center">
//                                 <Trophy className="w-4 h-4 mr-1" /> Project Complete!
//                              </span>
//                         )}
//                     </div>
//                 </motion.div>

//                 {/* Main Content: Sidebar + Level Editor */}
//                 <div className="flex flex-col lg:flex-row lg:space-x-8">
                    
//                     {/* Level Selector Sidebar (Left) */}
//                     <motion.div
//                         initial={{ opacity: 0, x: -20 }}
//                         animate={{ opacity: 1, x: 0 }}
//                         transition={{ duration: 0.5, delay: 0.2 }}
//                         className="lg:w-1/3 mb-8 lg:mb-0"
//                     >
//                         <h2 className="text-xl font-semibold mb-4 text-gray-300">Project Timeline</h2>
//                         <div className="p-4 bg-gray-800 rounded-xl border border-purple-500/20 shadow-lg">
//                             {projectData.levels.map((level) => (
//                                 <LevelItem 
//                                     key={level.id}
//                                     level={level}
//                                     status={getLevelStatus(level.levelNumber)}
//                                     isActive={activeLevel && activeLevel.id === level.id}
//                                 />
//                             ))}
//                         </div>
//                     </motion.div>

//                     {/* Level Details & Code Editor (Right) */}
//                     <motion.div
//                         initial={{ opacity: 0, x: 20 }}
//                         animate={{ opacity: 1, x: 0 }}
//                         transition={{ duration: 0.5, delay: 0.2 }}
//                         className="lg:w-2/3"
//                     >
//                         {activeLevel ? (
//                             <div className="p-6 bg-gray-800 rounded-xl border border-pink-500/20 shadow-lg space-y-6">
//                                 {/* Level Title and Instructions */}
//                                 <div className="border-b border-gray-700 pb-4">
//                                     <h2 className="text-2xl font-bold text-pink-400 mb-2">
//                                         Level {activeLevel.levelNumber}: {activeLevel.title}
//                                     </h2>
//                                     <p className="text-gray-300">{activeLevel.instruction}</p>
//                                 </div>

//                                 {/* Hints (Hidden by default, can be toggled) */}
//                                 {activeLevel.hints && activeLevel.hints.length > 0 && (
//                                     <details className="bg-white/5 p-4 rounded-lg cursor-pointer transition duration-200 hover:bg-white/10">
//                                         <summary className="font-semibold text-yellow-400 flex items-center space-x-2">
//                                             <Lightbulb className="w-4 h-4" />
//                                             <span>Show Hints ({activeLevel.hints.length})</span>
//                                         </summary>
//                                         <ul className="list-disc list-inside text-sm text-gray-400 mt-2 ml-4 space-y-1">
//                                             {activeLevel.hints.map((hint, i) => <li key={i}>{hint}</li>)}
//                                         </ul>
//                                     </details>
//                                 )}

//                                 {/* Code Editor Area (Simulated) */}
//                                 <div>
//                                     <label className="block text-sm font-medium text-gray-300 mb-2">Your Code Editor ({currentLang?.name || 'Code'})</label>
//                                     <textarea
//                                         value={code}
//                                         onChange={(e) => setCode(e.target.value)}
//                                         className="w-full h-64 p-4 font-mono text-sm bg-gray-900 border border-gray-700 rounded-lg text-white resize-none focus:ring-2 focus:ring-purple-500 outline-none"
//                                         placeholder={getCodePlaceholder(selectedLanguage)}
//                                     />
//                                 </div>
                                
//                                 {/* Action Buttons */}
//                                 <div className="flex justify-end space-x-4">
//                                     <button
//                                         onClick={() => console.log(activeLevel.testScript)}
//                                         className="px-6 py-3 rounded-xl text-sm font-medium text-purple-300 border border-purple-500/50 hover:bg-purple-900/50 transition duration-200"
//                                     >
//                                         Run Test Script
//                                     </button>
                                    
//                                     {getLevelStatus(activeLevel.levelNumber) !== 'completed' && (
//                                         <motion.button
//                                             whileHover={{ scale: 1.05 }}
//                                             whileTap={{ scale: 0.98 }}
//                                             onClick={handleSubmitCode}
//                                             disabled={getLevelStatus(activeLevel.levelNumber) === 'locked'}
//                                             className={`px-8 py-3 rounded-xl font-bold text-white transition duration-300 shadow-lg ${
//                                                 getLevelStatus(activeLevel.levelNumber) === 'locked'
//                                                     ? 'bg-gray-500/50 cursor-not-allowed'
//                                                     : 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 shadow-purple-500/40'
//                                             }`}
//                                         >
//                                             Submit Code & Unlock Next Level
//                                         </motion.button>
//                                     )}

//                                     {getLevelStatus(activeLevel.levelNumber) === 'completed' && (
//                                         <div className="px-8 py-3 rounded-xl font-bold text-green-700 bg-green-200/50 border border-green-500 flex items-center space-x-2">
//                                             <CheckCircle className="w-5 h-5" />
//                                             <span>Level Complete!</span>
//                                         </div>
//                                     )}
//                                 </div>
//                             </div>
//                         ) : (
//                             <div className="text-center p-12 bg-gray-800/50 rounded-xl text-gray-400">
//                                 Select an unlocked level from the timeline to begin.
//                             </div>
//                         )}
//                     </motion.div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default ProjectGame;




import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Zap, CheckCircle, Lock, PlayCircle, Loader, AlertTriangle, Lightbulb, Code, Trophy } from 'lucide-react';

// --- CONFIGURATION: Available Languages ---
const LANGUAGES = [
    { name: 'React (Frontend)', value: 'react', icon: '⚛️', color: 'text-cyan-400' },
    { name: 'Next.js (Fullstack)', value: 'nextjs', icon: '▲', color: 'text-white' },
    { name: 'HTML/CSS/JS', value: 'htmljs', icon: '🌐', color: 'text-orange-400' },
    { name: 'Spring Boot (Backend)', value: 'spring', icon: '🍃', color: 'text-green-400' },
    { name: 'Python (Django)', value: 'django', icon: '🐍', color: 'text-blue-400' },
    { name: 'C# (.NET)', value: 'csharp', icon: '🔷', color: 'text-purple-400' },
    { name: 'Ruby (on Rails)', value: 'ruby', icon: '💎', color: 'text-red-400' },
];

const getCodePlaceholder = (language) => {
    switch (language) {
        case 'spring':
            return '// Start writing your Java/Kotlin controller here...\n\n@RestController\npublic class TaskController {\n  // ... implement CRUD logic\n}';
        case 'django':
            return '# Start writing your Python view here...\n\nfrom django.shortcuts import render\n\ndef login_view(request):\n    # ... implement authentication logic\n';
        case 'htmljs':
            return '<!-- Start writing your HTML structure and inline JS/CSS here -->\n\n<!DOCTYPE html>\n<html lang="en">\n<head>\n    <title>Simple Page</title>\n</head>\n<body>\n    <h1>Hello World</h1>\n    <script>\n        // Your JavaScript logic\n    </script>\n</body>\n</html>';
        case 'csharp':
            return '// Start writing your C# class here...\n\nnamespace ProjectBuilder\n{\n    public class UserService\n    {\n        public List<string> GetUsers() => new List<string> { "Alice", "Bob" };\n    }\n}';
        case 'ruby':
            return '# Start writing your Ruby class or method here...\n\nclass BlogPost\n  def title\n    "My First Post"\n  end\nend';
        case 'nextjs':
            return '// Start writing your Next.js component (TypeScript/JS) here...\n\nexport default function HomePage() {\n  return (\n    <div className="p-4">\n        <h1>Next.js Dashboard</h1>\n    </div>\n  );\n}';
        case 'react':
        default:
            return '// Your solution code here...\n\nfunction Counter() {\n  // ... implement React logic\n}';
    }
};

// --- MOCK API DATA AND FETCH FUNCTION ---

// Helper function to generate mock levels
const genericLevels = (count, baseTitle, language, startId) => Array.from({ length: count }).map((_, i) => ({
    id: startId + i + 1,
    levelNumber: i + 1,
    title: `${baseTitle} - Step ${i + 1}`,
    instruction: `Implement the core logic for step ${i + 1} of the ${language} project.`,
    hints: [`Consult official ${language} documentation.`],
    xpReward: 50 + i * 25,
    testScript: `Automated test for Level ${i + 1}`,
}));

const getMockProject = (language) => {
    // Detailed data for the React project
    const reactLevels = [
        { id: 101, levelNumber: 1, title: "Initial State & Display", instruction: "Create the component and initialize a state variable 'count' to 0. Display the current count value in the UI.", hints: ["Use useState(0)"], xpReward: 50, testScript: "Test for initial count display." },
        { id: 102, levelNumber: 2, title: "Implement Increment", instruction: "Add a button labeled 'Increment' that calls a handler function to increase the count by 1.", hints: ["Define an onClick handler.", "Use the setCount function."], xpReward: 75, testScript: "Test for count > 0 after click." },
        { id: 103, levelNumber: 3, title: "Implement Decrement", instruction: "Add a 'Decrement' button. Ensure the count never drops below zero.", hints: ["Add a conditional check before decreasing the count."], xpReward: 100, testScript: "Test count remains >= 0." },
        { id: 104, levelNumber: 4, title: "Reset Functionality", instruction: "Add a 'Reset' button that instantly sets the count back to 0.", hints: ["Set state back to the initial value."], xpReward: 125, testScript: "Test count resets to 0." },
        { id: 105, levelNumber: 5, title: "Styling and Finish", instruction: "Apply basic CSS (Tailwind classes) to make the buttons and display visually appealing.", hints: ["Use bg-*, text-*, and shadow-* classes."], xpReward: 150, testScript: "Final aesthetic review." },
    ];
    
    switch (language) {
        case 'nextjs':
            return {
                id: 4,
                title: "Build a Simple Blog with Routing (Next.js)",
                description: "Implement dynamic routing, data fetching (mocked), and component structure in Next.js.",
                totalLevels: 4,
                levels: genericLevels(4, "Next.js Core Setup", language, 400),
            };
        case 'htmljs':
            return {
                id: 5,
                title: "Create a Vanilla JavaScript To-Do List",
                description: "Master DOM manipulation by building a responsive To-Do list using pure HTML, CSS, and JavaScript.",
                totalLevels: 5,
                levels: genericLevels(5, "DOM Manipulation", language, 500),
            };
        case 'csharp':
            return {
                id: 6,
                title: "Develop a C# Console Application",
                description: "Write a small C# application to handle file input/output and simple data processing.",
                totalLevels: 3,
                levels: genericLevels(3, "C# Logic & IO", language, 600),
            };
        case 'ruby':
            return {
                id: 7,
                title: "Build a Simple Class Structure (Ruby)",
                description: "Define a set of Ruby classes with inheritance and method definitions to model a library system.",
                totalLevels: 3,
                levels: genericLevels(3, "Ruby Object Modeling", language, 700),
            };
        case 'spring':
            return {
                id: 2,
                title: "Build a Simple Task Management REST API (Spring Boot)",
                description: "Create a basic CRUD endpoint for a 'Task' resource, focusing on controller, service, and repository layers.",
                totalLevels: 4,
                levels: genericLevels(4, "API Endpoint Setup", language, 200),
            };
        case 'django':
            return {
                id: 3,
                title: "Create a Blog Post Listing App (Django)",
                description: "Implement Model, View, and Template logic to display a list of mock blog posts from a database.",
                totalLevels: 3,
                levels: genericLevels(3, "MVT Pattern Implementation", language, 300),
            };
        case 'react':
        default:
            return {
                id: 1,
                title: "Build a Simple Counter Component (React)",
                description: "Master essential React concepts like state management and event handling by building a functional counter.",
                totalLevels: 5,
                levels: reactLevels,
            };
    }
};

const mockUserProgress = {
    // Progress starts fresh for a new project/language
    levelUnlocked: 1, 
    completedLevels: [], 
};

// Simulated dynamic fetch that depends on the selected language
const fetchData = async (language) => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800)); 
    
    // In a real application, you would use 'language' to fetch the correct Project entity
    // and the user's specific progress for that project.

    return {
        project: getMockProject(language),
        progress: mockUserProgress
    };
};
// --- END MOCK API DATA AND FETCH FUNCTION ---

// Custom hook to handle state and logic
const useProjectGame = () => {
    const [selectedLanguage, setSelectedLanguage] = useState(LANGUAGES[0].value);
    const [projectData, setProjectData] = useState(null);
    const [progress, setProgress] = useState(null);
    const [activeLevel, setActiveLevel] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [code, setCode] = useState(getCodePlaceholder(LANGUAGES[0].value));

    // Effect to load game data whenever the language changes
    useEffect(() => {
        const loadGame = async (language) => {
            setIsLoading(true);
            setError(null);
            // Reset code state when switching projects/languages
            setCode(getCodePlaceholder(language)); 
            
            try {
                // Simulate fetching project data based on the language
                const data = await fetchData(language);
                
                setProjectData(data.project);
                setProgress(data.progress);
                
                // Set the initial active level to the unlocked one (Level 1 for a new project)
                const initialLevel = data.project.levels.find(l => l.levelNumber === data.progress.levelUnlocked);
                setActiveLevel(initialLevel || data.project.levels[0]); 
            } catch (err) {
                console.error("Error loading game data:", err);
                setError("Failed to load project or user progress data.");
            } finally {
                setIsLoading(false);
            }
        };
        loadGame(selectedLanguage);
    }, [selectedLanguage]); // Dependency on selectedLanguage

    // Function to handle simulated code submission and level unlock
    const handleSubmitCode = useCallback(() => {
        if (!activeLevel || !projectData || !progress) return;

        // --- SIMULATION OF CODE TESTING AND PROGRESS UPDATE ---
        
        const nextLevelNumber = activeLevel.levelNumber + 1;
        const totalLevels = projectData.totalLevels;
        
        // 2. Update local progress state
        const newCompletedLevels = [...progress.completedLevels, activeLevel.levelNumber];
        
        let newLevelUnlocked = progress.levelUnlocked;
        let nextActiveLevel = activeLevel;

        if (nextLevelNumber <= totalLevels) {
            newLevelUnlocked = nextLevelNumber;
            // Find and set the next level as active
            nextActiveLevel = projectData.levels.find(l => l.levelNumber === nextLevelNumber);
        } else {
            // Project completed! 
            newLevelUnlocked = totalLevels + 1; 
        }

        setProgress(prev => ({
            ...prev,
            levelUnlocked: newLevelUnlocked,
            completedLevels: newCompletedLevels
        }));
        
        setActiveLevel(nextActiveLevel);

        // Reset code editor for the next level
        setCode(getCodePlaceholder(selectedLanguage));

    }, [activeLevel, projectData, progress, selectedLanguage]);

    // Function to determine level status
    const getLevelStatus = (levelNumber) => {
        if (!progress) return 'locked';
        if (progress.completedLevels.includes(levelNumber)) return 'completed';
        if (levelNumber === progress.levelUnlocked) return 'unlocked';
        return 'locked';
    };

    return {
        selectedLanguage,
        setSelectedLanguage,
        projectData,
        progress,
        activeLevel,
        isLoading,
        error,
        code,
        setCode,
        handleSubmitCode,
        getLevelStatus,
        setActiveLevel
    };
};

// --- ProjectGame Component ---

const ProjectGame = () => {
    const { 
        selectedLanguage,
        setSelectedLanguage,
        projectData, 
        progress, 
        activeLevel, 
        isLoading, 
        error, 
        code, 
        setCode, 
        handleSubmitCode, 
        getLevelStatus, 
        setActiveLevel 
    } = useProjectGame();

    const currentLang = LANGUAGES.find(l => l.value === selectedLanguage);
    const isProjectComplete = progress && projectData && progress.completedLevels.length === projectData.totalLevels;

    // --- Language Selector Component ---
    const LanguageSelector = () => (
        <div className="flex flex-wrap gap-3 mb-8">
            <h2 className="text-xl font-bold text-gray-300 w-full mb-2 flex items-center space-x-2">
                <Code className="w-5 h-5 text-purple-400" />
                <span>Choose Your Project Language:</span>
            </h2>
            {LANGUAGES.map((lang) => (
                <motion.button
                    key={lang.value}
                    onClick={() => setSelectedLanguage(lang.value)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-full font-semibold transition-all duration-200 shadow-md text-sm ${
                        selectedLanguage === lang.value
                            ? 'bg-purple-600 border border-purple-400 text-white shadow-purple-500/50'
                            : 'bg-gray-700 hover:bg-gray-600 border border-gray-600 text-gray-300'
                    }`}
                >
                    <span className={`text-lg ${lang.color}`}>{lang.icon}</span>
                    <span>{lang.name}</span>
                </motion.button>
            ))}
        </div>
    );

    // --- Loading and Error States ---
    if (isLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-r from-indigo-950 to-purple-900 flex justify-center items-center font-sans">
                <Loader className="w-10 h-10 text-purple-400 animate-spin" />
                <p className="ml-4 text-purple-400 text-xl">Loading Project ({currentLang?.name || '...'})</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gradient-to-r from-indigo-950 to-purple-900 p-8 flex justify-center font-sans">
                <div className="max-w-4xl w-full p-6 bg-red-900/20 border border-red-500 rounded-xl flex flex-col items-center space-y-3 text-center">
                    <AlertTriangle className="w-8 h-8 text-red-400" />
                    <p className="text-red-300 font-bold text-lg">System Error</p>
                    <p className="text-red-400 text-sm">{error}</p>
                </div>
            </div>
        );
    }

    // --- Level Item Component ---
    const LevelItem = ({ level, status, isActive }) => {
        const isLocked = status === 'locked';
        const isCompleted = status === 'completed';

        const statusStyles = {
            completed: 'bg-green-700/30 border-green-500/50 text-green-300 hover:bg-green-700/50',
            unlocked: 'bg-purple-700/30 border-purple-500/50 text-purple-300 hover:bg-purple-700/50',
            locked: 'bg-gray-800/30 border-gray-700/50 text-gray-500 cursor-not-allowed',
        };

        const activeStyles = isActive 
            ? 'ring-4 ring-pink-500/50 scale-[1.03] shadow-lg shadow-pink-500/20' 
            : '';

        const handleClick = () => {
            if (!isLocked) {
                setActiveLevel(level);
            }
        };

        return (
            <motion.div
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex items-center space-x-4 p-4 rounded-xl transition-all duration-300 mb-2 ${statusStyles[status]} ${activeStyles}`}
                onClick={handleClick}
            >
                <div className="flex-shrink-0">
                    {isCompleted && <CheckCircle className="w-6 h-6 text-green-400" />}
                    {isLocked && <Lock className="w-6 h-6 text-gray-500" />}
                    {status === 'unlocked' && <PlayCircle className="w-6 h-6 text-purple-400" />}
                </div>
                <div className="flex-grow">
                    <p className="text-sm font-semibold flex items-center">
                        Level {level.levelNumber}: {level.title}
                    </p>
                    <div className="text-xs text-gray-400 flex items-center space-x-2 mt-1">
                        <Zap className="w-3 h-3 text-yellow-400" />
                        <span>{level.xpReward} XP</span>
                    </div>
                </div>
            </motion.div>
        );
    };

    // --- Main Render ---
    return (
        <div className="min-h-screen bg-gradient-to-r from-indigo-950 to-purple-900 font-sans text-white p-4 sm:p-8">
            <div className="max-w-6xl mx-auto">
                <LanguageSelector />

                {/* Project Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-8 p-6 bg-purple-500/50 rounded-xl border border-gray-700/50 shadow-xl"
                >
                    <div className="flex items-center space-x-4 mb-2">
                        <BookOpen className="w-8 h-8 text-purple-400" />
                        <h1 className="text-3xl font-bold text-white">{projectData.title}</h1>
                    </div>
                    <p className="text-gray-400 mt-2">{projectData.description}</p>
                    <div className="mt-4 flex space-x-4 text-sm font-medium">
                        <span className="text-purple-300">{progress.completedLevels.length} / {projectData.totalLevels} Levels Completed</span>
                        {isProjectComplete && (
                             <span className="text-green-400 font-bold flex items-center">
                                <Trophy className="w-4 h-4 mr-1" /> Project Complete!
                             </span>
                        )}
                    </div>
                </motion.div>

                {/* Main Content: Sidebar + Level Editor */}
                <div className="flex flex-col lg:flex-row lg:space-x-8">
                    
                    {/* Level Selector Sidebar (Left) */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="lg:w-1/3 mb-8 lg:mb-0"
                    >
                        <h2 className="text-xl font-semibold mb-4 text-gray-300">Project Timeline</h2>
                        <div className="p-4 bg-gray-800 rounded-xl border border-purple-500/20 shadow-lg">
                            {projectData.levels.map((level) => (
                                <LevelItem 
                                    key={level.id}
                                    level={level}
                                    status={getLevelStatus(level.levelNumber)}
                                    isActive={activeLevel && activeLevel.id === level.id}
                                />
                            ))}
                        </div>
                    </motion.div>

                    {/* Level Details & Code Editor (Right) */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="lg:w-2/3"
                    >
                        {activeLevel ? (
                            <div className="p-6 bg-gray-800 rounded-xl border border-pink-500/20 shadow-lg space-y-6">
                                {/* Level Title and Instructions */}
                                <div className="border-b border-gray-700 pb-4">
                                    <h2 className="text-2xl font-bold text-pink-400 mb-2">
                                        Level {activeLevel.levelNumber}: {activeLevel.title}
                                    </h2>
                                    <p className="text-gray-300">{activeLevel.instruction}</p>
                                </div>

                                {/* Hints (Hidden by default, can be toggled) */}
                                {activeLevel.hints && activeLevel.hints.length > 0 && (
                                    <details className="bg-white/5 p-4 rounded-lg cursor-pointer transition duration-200 hover:bg-white/10">
                                        <summary className="font-semibold text-yellow-400 flex items-center space-x-2">
                                            <Lightbulb className="w-4 h-4" />
                                            <span>Show Hints ({activeLevel.hints.length})</span>
                                        </summary>
                                        <ul className="list-disc list-inside text-sm text-gray-400 mt-2 ml-4 space-y-1">
                                            {activeLevel.hints.map((hint, i) => <li key={i}>{hint}</li>)}
                                        </ul>
                                    </details>
                                )}

                                {/* Code Editor Area (Simulated) */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">Your Code Editor ({currentLang?.name || 'Code'})</label>
                                    <textarea
                                        value={code}
                                        onChange={(e) => setCode(e.target.value)}
                                        className="w-full h-64 p-4 font-mono text-sm bg-gray-900 border border-gray-700 rounded-lg text-white resize-none focus:ring-2 focus:ring-purple-500 outline-none"
                                        placeholder={getCodePlaceholder(selectedLanguage)}
                                    />
                                </div>
                                
                                {/* Action Buttons */}
                                <div className="flex justify-end space-x-4">
                                    <button
                                        onClick={() => console.log(activeLevel.testScript)}
                                        className="px-6 py-3 rounded-xl text-sm font-medium text-purple-300 border border-purple-500/50 hover:bg-purple-900/50 transition duration-200"
                                    >
                                        Run Test Script
                                    </button>
                                    
                                    {getLevelStatus(activeLevel.levelNumber) !== 'completed' && (
                                        <motion.button
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.98 }}
                                            onClick={handleSubmitCode}
                                            disabled={getLevelStatus(activeLevel.levelNumber) === 'locked'}
                                            className={`px-8 py-3 rounded-xl font-bold text-white transition duration-300 shadow-lg ${
                                                getLevelStatus(activeLevel.levelNumber) === 'locked'
                                                    ? 'bg-gray-500/50 cursor-not-allowed'
                                                    : 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 shadow-purple-500/40'
                                            }`}
                                        >
                                            Submit Code & Unlock Next Level
                                        </motion.button>
                                    )}

                                    {getLevelStatus(activeLevel.levelNumber) === 'completed' && (
                                        <div className="px-8 py-3 rounded-xl font-bold text-green-700 bg-green-200/50 border border-green-500 flex items-center space-x-2">
                                            <CheckCircle className="w-5 h-5" />
                                            <span>Level Complete!</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ) : (
                            <div className="text-center p-12 bg-gray-800/50 rounded-xl text-gray-400">
                                Select an unlocked level from the timeline to begin.
                            </div>
                        )}
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default ProjectGame;

