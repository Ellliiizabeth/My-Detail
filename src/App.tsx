import { useState } from 'react';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { Creation } from './components/Creation';
import { Experience } from './components/Experience';
import { About } from './components/About';
import { ProjectDetail } from './components/ProjectDetail';
import { getProjectById } from './data/projects';

type Page = 'home' | 'creation' | 'experience' | 'about' | 'project';

export default function App() {
  const [language, setLanguage] = useState<'zh' | 'en'>('zh');
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
    setSelectedProjectId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToCreation = () => {
    setCurrentPage('creation');
    setSelectedProjectId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleProjectClick = (projectId: string) => {
    setSelectedProjectId(projectId);
    setCurrentPage('project');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectedProject = selectedProjectId ? getProjectById(selectedProjectId) : null;

  return (
    <div className="min-h-screen bg-[#1b1b1b]">
      {/* Header shown on all pages except cover and home */}
      {currentPage !== 'home' && (
        <Header 
          language={language} 
          onLanguageChange={setLanguage}
          onHomeClick={handleBackToHome}
          showHome={true}
        />
      )}

      {/* Language Toggle for Home Page */}
      {currentPage === 'home' && (
        <div className="fixed top-8 right-8 z-50">
          <button
            onClick={() => setLanguage(language === 'zh' ? 'en' : 'zh')}
            className="text-xs text-[#aaa] hover:text-[#dbdbdb] transition-colors tracking-widest border-b border-transparent hover:border-[#dbdbdb] pb-1"
          >
            {language === 'zh' ? 'EN' : '中文'}
          </button>
        </div>
      )}

      {/* Page Content */}
      {currentPage === 'home' && (
        <HomePage language={language} onNavigate={handleNavigate} />
      )}
      
      {currentPage === 'creation' && (
        <div className="pt-24">
          <Creation 
            language={language} 
            onBack={handleBackToHome}
            onProjectClick={handleProjectClick}
          />
        </div>
      )}
      
      {currentPage === 'experience' && (
        <div className="pt-24">
          <Experience language={language} onBack={handleBackToHome} />
        </div>
      )}
      
      {currentPage === 'about' && (
        <div className="pt-24">
          <About language={language} onBack={handleBackToHome} />
        </div>
      )}

      {currentPage === 'project' && selectedProject && (
        <div className="pt-24">
          <ProjectDetail 
            project={selectedProject}
            language={language}
            onBack={handleBackToCreation}
          />
        </div>
      )}
    </div>
  );
}