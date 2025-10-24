import React, { useState, useCallback, useEffect, Suspense, lazy } from 'react';
import { GameMode, UserProfile, Screen, PerformanceRecord, ReflexGameResult, CerebralGameResult, HybridGameResult, FocusGameResult, RankEntry } from './types';
import Dashboard from './components/Dashboard';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import ProfileScreen from './components/ProfileScreen';
import StoreScreen from './components/StoreScreen';
import RankingsScreen from './components/RankingsScreen';
import FriendsScreen from './components/FriendsScreen';
import GameNav from './components/GameNav';
import LoginScreen from './components/LoginScreen';
import CreateNicknameScreen from './components/CreateNicknameScreen';
import AdminPage from './components/AdminPage';
import AdminLoginModal from './components/AdminLoginModal';
import OnboardingTutorial from './components/OnboardingTutorial';
import { toggleMute, getMuteState } from './utils/audio';
import { initialProfile } from './data/initialData';
import { globalRanking as initialGlobalRanking } from './data/rankingsData';

// Lazy load game components
const ReflexGame = lazy(() => import('./components/ReflexGame'));
const CerebralGame = lazy(() => import('./components/CerebralGame'));
const HybridGame = lazy(() => import('./components/HybridGame'));
const FocusGame = lazy(() => import('./components/FocusGame'));

const playableGameModes = [GameMode.Cerebral, GameMode.Reflex, GameMode.Hybrid, GameMode.Focus];
const ADMIN_USER_ID = 'dev-admin-001';

const LoadingIndicator: React.FC = () => (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-cyan-400"></div>
      <p className="mt-4 text-xl text-cyan-400 text-glow-cyan">Carregando Treino...</p>
    </div>
);

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [needsNickname, setNeedsNickname] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile>(initialProfile);
  const [activeScreen, setActiveScreen] = useState<Screen>(Screen.Dashboard);
  const [activeGame, setActiveGame] = useState<GameMode | null>(null);
  const [isMuted, setIsMuted] = useState(getMuteState());
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [globalRankingData, setGlobalRankingData] = useState<RankEntry[]>([]);
  const [showOnboarding, setShowOnboarding] = useState(false);

  // Load state from localStorage on initial render
  useEffect(() => {
    try {
      const savedProfile = localStorage.getItem('userProfile');
      if (savedProfile) {
        const parsedProfile = JSON.parse(savedProfile);
        if (parsedProfile.nickname && parsedProfile.userId) {
            if (!parsedProfile.friends) {
                parsedProfile.friends = [];
            }
             // MIGRATION STEP from highScores to scores
            if (parsedProfile.highScores && !parsedProfile.scores) {
                parsedProfile.scores = parsedProfile.highScores;
                delete parsedProfile.highScores;
            }
            if (!parsedProfile.scores) { 
                parsedProfile.scores = {};
            }
            setUserProfile(parsedProfile);
        }
      }
       const savedRanking = localStorage.getItem('globalRanking');
      if (savedRanking) {
        setGlobalRankingData(JSON.parse(savedRanking));
      } else {
        setGlobalRankingData(initialGlobalRanking);
      }
      const savedMuteState = localStorage.getItem('isMuted');
      if (savedMuteState) {
        const muted = JSON.parse(savedMuteState);
        setIsMuted(muted);
        toggleMute(muted);
      }
    } catch (error) {
      console.error("Failed to load state from localStorage", error);
    }
  }, []);

  // Save profile to localStorage and sync with ranking whenever it changes
  useEffect(() => {
    if (userProfile.nickname && userProfile.userId) {
      localStorage.setItem('userProfile', JSON.stringify(userProfile));

      // Sync with global ranking data
      setGlobalRankingData(prevRanking => {
          const userEntry: Omit<RankEntry, 'rank'> = {
              nickname: userProfile.nickname,
              level: userProfile.level,
              scores: userProfile.scores,
              isUser: true,
          };

          const userIndex = prevRanking.findIndex(u => u.nickname === userProfile.nickname);
          
          if (userIndex > -1) {
              const newRanking = [...prevRanking];
              newRanking[userIndex] = { ...newRanking[userIndex], ...userEntry };
              return newRanking;
          } else {
              return [...prevRanking, { ...userEntry }];
          }
      });
    }
  }, [userProfile]);

  // Save global ranking to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('globalRanking', JSON.stringify(globalRankingData));
  }, [globalRankingData]);
  
  // Save mute state to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('isMuted', JSON.stringify(isMuted));
    toggleMute(isMuted);
  }, [isMuted]);

  const handleLoginSuccess = () => {
    const savedProfile = localStorage.getItem('userProfile');
    const hasSeenOnboarding = localStorage.getItem('hasSeenOnboarding');
    
    if (savedProfile) {
        setIsAuthenticated(true);
        setNeedsNickname(false);
        
        // Mostrar tutorial se for um usuário novo
        if (!hasSeenOnboarding) {
          setShowOnboarding(true);
        }
    } else {
        setIsAuthenticated(true);
        setNeedsNickname(true);
    }
  };

  const handleLogout = () => {
    // Limpar dados do localStorage
    localStorage.removeItem('userProfile');
    localStorage.removeItem('globalRanking');
    localStorage.removeItem('isMuted');
    
    // Resetar estados
    setIsAuthenticated(false);
    setNeedsNickname(false);
    setUserProfile(initialProfile);
    setActiveScreen(Screen.Dashboard);
    setActiveGame(null);
    setIsMuted(false);
    setIsAdminAuthenticated(false);
    setGlobalRankingData([]);
    
    // Fazer logout do Supabase se estiver conectado
    if (typeof window !== 'undefined' && window.supabase) {
      window.supabase.auth.signOut();
    }
  };

  const handleNicknameSet = (newProfile: UserProfile) => {
    setUserProfile(newProfile);
    setNeedsNickname(false);
  };

  const handleGameComplete = useCallback((gameMode: GameMode, result: ReflexGameResult | CerebralGameResult | HybridGameResult | FocusGameResult) => {
    setUserProfile(prevProfile => {
      const isPremium = !!prevProfile.premiumExpirationTimestamp && prevProfile.premiumExpirationTimestamp > Date.now();
      const scoreToAdd = isPremium ? Math.round(result.score * 1.1) : result.score;
      const newNeuralPoints = prevProfile.neuralPoints + scoreToAdd;
      const newLevel = Math.floor(newNeuralPoints / 150) + 1;
      
      const newScores = { ...prevProfile.scores };
      const currentHighScoreForMode = newScores[gameMode] || 0;
      newScores[gameMode] = Math.max(currentHighScoreForMode, result.score);

      let avatarColor = prevProfile.avatarColor;
      if (newLevel > prevProfile.level) {
        const colors = ['cyan', 'purple', 'green', 'yellow', 'red'];
        avatarColor = colors[(newLevel - 1) % colors.length];
      }
      
      const newPerformanceRecord: PerformanceRecord = {
          game: gameMode,
          score: result.score,
          timestamp: Date.now(),
          details: {},
      };
      
      if ('accuracy' in result) {
        newPerformanceRecord.details!.accuracy = result.accuracy;
        newPerformanceRecord.details!.reactionTime = result.avgReactionTime;
      }
      if ('highestLevel' in result) {
        newPerformanceRecord.details!.level = result.highestLevel;
      }
       if ('level' in result) {
        newPerformanceRecord.details!.level = result.level;
      }


      // Achievement Logic
      const newAchievements = { ...prevProfile.achievements };
      if (!newAchievements['first_game'].unlocked) {
          newAchievements['first_game'] = { ...newAchievements['first_game'], unlocked: true, unlockRecord: newPerformanceRecord };
      }
      if (gameMode === GameMode.Reflex && result.score > 150 && !newAchievements['reflex_150'].unlocked) {
          newAchievements['reflex_150'] = { ...newAchievements['reflex_150'], unlocked: true, unlockRecord: newPerformanceRecord };
      }
      if (gameMode === GameMode.Cerebral && (result as CerebralGameResult).highestLevel >= 10 && !newAchievements['cerebral_10'].unlocked) {
          newAchievements['cerebral_10'] = { ...newAchievements['cerebral_10'], unlocked: true, unlockRecord: newPerformanceRecord };
      }
      if (newLevel >= 5 && !newAchievements['level_5'].unlocked) {
          newAchievements['level_5'] = { ...newAchievements['level_5'], unlocked: true, unlockRecord: newPerformanceRecord };
      }

      // Keep the full performance history
      const updatedPerformanceHistory = [newPerformanceRecord, ...prevProfile.performanceHistory];

      return {
        ...prevProfile,
        neuralPoints: newNeuralPoints,
        level: newLevel,
        scores: newScores,
        avatarColor,
        performanceHistory: updatedPerformanceHistory,
        achievements: newAchievements,
      };
    });
    setActiveGame(null);
    setActiveScreen(Screen.Dashboard);
  }, []);

  const selectGameMode = (mode: GameMode) => {
    setActiveGame(mode);
  };

  const handleBackToDashboard = () => {
    setActiveGame(null);
    setActiveScreen(Screen.Dashboard);
  };

  const handleNextGame = () => {
      if (!activeGame) return;
      const currentIndex = playableGameModes.indexOf(activeGame);
      const nextIndex = (currentIndex + 1) % playableGameModes.length;
      setActiveGame(playableGameModes[nextIndex]);
  };

  const handleAdminLoginSuccess = () => {
    setIsAdminAuthenticated(true);
    setIsAdminLoginOpen(false);
    setIsAdminPanelOpen(true);
  };

  const handleOnboardingComplete = () => {
    localStorage.setItem('hasSeenOnboarding', 'true');
    setShowOnboarding(false);
  };

  const renderGame = () => {
    switch (activeGame) {
      case GameMode.Reflex:
        return <ReflexGame onGameEnd={(result) => handleGameComplete(GameMode.Reflex, result)} />;
      case GameMode.Cerebral:
        return <CerebralGame onGameEnd={(result) => handleGameComplete(GameMode.Cerebral, result)} />;
      case GameMode.Hybrid:
        return <HybridGame onGameEnd={(result) => handleGameComplete(GameMode.Hybrid, result)} />;
      case GameMode.Focus:
        return <FocusGame onGameEnd={(result) => handleGameComplete(GameMode.Focus, result)} />;
      default:
        return null;
    }
  };

  const renderScreen = () => {
    switch (activeScreen) {
        case Screen.Profile:
            return <ProfileScreen userProfile={userProfile} setActiveScreen={setActiveScreen} onLogout={handleLogout} />;
        case Screen.Store:
            return <StoreScreen userProfile={userProfile} setUserProfile={setUserProfile} />;
        case Screen.Rankings:
            return <RankingsScreen userProfile={userProfile} setUserProfile={setUserProfile} globalRankingData={globalRankingData} />;
        case Screen.Friends:
            return <FriendsScreen userProfile={userProfile} setActiveScreen={setActiveScreen} />;
        case Screen.Dashboard:
        default:
            return <Dashboard userProfile={userProfile} onSelectMode={selectGameMode} />;
    }
  };

  if (!isAuthenticated) {
    return <LoginScreen onLoginSuccess={handleLoginSuccess} />;
  }

  if (needsNickname) {
    return <CreateNicknameScreen onNicknameSet={handleNicknameSet} />;
  }

  return (
    <>
      {isAdminLoginOpen && (
          <AdminLoginModal 
            onClose={() => setIsAdminLoginOpen(false)}
            onLoginSuccess={handleAdminLoginSuccess}
          />
      )}
      {isAdminPanelOpen && isAdminAuthenticated && (
        <AdminPage
          userProfile={userProfile}
          setUserProfile={setUserProfile}
          globalRanking={globalRankingData}
          setGlobalRanking={setGlobalRankingData}
          onClose={() => setIsAdminPanelOpen(false)}
        />
      )}
      {showOnboarding && (
        <OnboardingTutorial
          isOpen={showOnboarding}
          onClose={() => setShowOnboarding(false)}
          onComplete={handleOnboardingComplete}
        />
      )}
      {activeGame ? (
         <div className="h-screen bg-black text-white flex flex-col items-center">
            <div className="w-full max-w-4xl h-full mx-auto relative">
                <GameNav onBack={handleBackToDashboard} onNext={handleNextGame} />
                <Suspense fallback={<LoadingIndicator />}>
                    {renderGame()}
                </Suspense>
            </div>
        </div>
      ) : (
        <div className="min-h-screen bg-black text-white p-4 sm:p-6 lg:p-8 flex flex-col items-center">
          <div className="w-full max-w-4xl mx-auto pb-20"> {/* padding-bottom for nav */}
            <Header
              userProfile={userProfile}
              isMuted={isMuted}
              setIsMuted={setIsMuted}
              showAdminButton={userProfile.userId === ADMIN_USER_ID}
              onAdminClick={() => setIsAdminLoginOpen(true)}
            />
            <main className="mt-8 bg-gray-900/50 border border-cyan-400/30 rounded-lg shadow-2xl shadow-cyan-500/10 backdrop-blur-sm">
              <div className="min-h-[60vh]">
                 {renderScreen()}
              </div>
            </main>
          </div>
          <BottomNav activeScreen={activeScreen} setActiveScreen={setActiveScreen} />
        </div>
      )}
    </>
  );
};

export default App;