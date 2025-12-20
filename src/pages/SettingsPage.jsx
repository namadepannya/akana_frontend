// src/pages/SettingsPage.jsx
import { Sun, Moon, Monitor } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const SettingsPage = () => {
  const { theme, setTheme } = useTheme();

  return (
    <div className="p-6 min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Settings</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Customize your application preferences
          </p>
        </div>

        {/* Settings Sections */}
        <div className="space-y-6">
          {/* Appearance Section */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 transition-colors">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Appearance
            </h2>
            
            <div className="space-y-4">
              {/* Theme Selector */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Theme Mode
                </label>
                
                <div className="grid grid-cols-2 gap-4">
                  {/* Light Mode */}
                  <button
                    onClick={() => setTheme('light')}
                    className={`
                      flex items-center gap-3 p-4 rounded-lg border-2 transition-all
                      ${theme === 'light' 
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                      }
                    `}
                  >
                    <div className={`
                      p-2 rounded-full 
                      ${theme === 'light' ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'}
                    `}>
                      <Sun size={20} />
                    </div>
                    <div className="text-left">
                      <div className={`font-medium ${theme === 'light' ? 'text-blue-700 dark:text-blue-400' : 'text-gray-900 dark:text-white'}`}>
                        Light Mode
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        Bright and clear
                      </div>
                    </div>
                    {theme === 'light' && (
                      <div className="ml-auto">
                        <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-white"></div>
                        </div>
                      </div>
                    )}
                  </button>

                  {/* Dark Mode */}
                  <button
                    onClick={() => setTheme('dark')}
                    className={`
                      flex items-center gap-3 p-4 rounded-lg border-2 transition-all
                      ${theme === 'dark' 
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                      }
                    `}
                  >
                    <div className={`
                      p-2 rounded-full 
                      ${theme === 'dark' ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'}
                    `}>
                      <Moon size={20} />
                    </div>
                    <div className="text-left">
                      <div className={`font-medium ${theme === 'dark' ? 'text-blue-700 dark:text-blue-400' : 'text-gray-900 dark:text-white'}`}>
                        Dark Mode
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        Easy on the eyes
                      </div>
                    </div>
                    {theme === 'dark' && (
                      <div className="ml-auto">
                        <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-white"></div>
                        </div>
                      </div>
                    )}
                  </button>
                </div>
              </div>

              {/* Preview */}
              <div className="mt-6 p-4 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Preview
                </p>
                <div className="space-y-2">
                  <div className="h-8 bg-white dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700"></div>
                  <div className="h-8 bg-white dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700"></div>
                  <div className="h-8 bg-white dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Coming Soon Section */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 transition-colors">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              More Settings Coming Soon
            </h2>
            <div className="text-gray-600 dark:text-gray-400 space-y-2">
              <p className="flex items-center gap-2">
                <span className="w-2 h-2 bg-gray-400 dark:bg-gray-600 rounded-full"></span>
                Language preferences
              </p>
              <p className="flex items-center gap-2">
                <span className="w-2 h-2 bg-gray-400 dark:bg-gray-600 rounded-full"></span>
                Notification settings
              </p>
              <p className="flex items-center gap-2">
                <span className="w-2 h-2 bg-gray-400 dark:bg-gray-600 rounded-full"></span>
                Profile customization
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;