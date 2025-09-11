// import React, { createContext, useContext, useEffect, useState } from 'react';
// import { Moon, Sun, Monitor } from 'lucide-react';
// import { Button } from './ui/button';

// const ThemeContext = createContext();

// export const useTheme = () => {
//   const context = useContext(ThemeContext);
//   if (!context) {
//     throw new Error('useTheme must be used within a ThemeProvider');
//   }
//   return context;
// };

// export const ThemeProvider = ({ children }) => {
//   const [theme, setTheme] = useState('dark');

//   useEffect(() => {
//     const savedTheme = localStorage.getItem('theme') || 'dark';
//     setTheme(savedTheme);
//     applyTheme(savedTheme);
//   }, []);

//   const applyTheme = (newTheme) => {
//     const root = document.documentElement;
    
//     if (newTheme === 'system') {
//       const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
//       root.classList.toggle('dark', systemTheme === 'dark');
//     } else {
//       root.classList.toggle('dark', newTheme === 'dark');
//     }
//   };

//   const changeTheme = (newTheme) => {
//     setTheme(newTheme);
//     localStorage.setItem('theme', newTheme);
//     applyTheme(newTheme);
//   };

//   return (
//     <ThemeContext.Provider value={{ theme, changeTheme }}>
//       {children}
//     </ThemeContext.Provider>
//   );
// };

// export const ThemeToggle = () => {
//   const { theme, changeTheme } = useTheme();

//   const themes = [
//     { name: 'dark', icon: Moon, label: 'Dark' },
//     { name: 'light', icon: Sun, label: 'Light' },
//     { name: 'system', icon: Monitor, label: 'System' }
//   ];

//   return (
//     <div className="fixed top-6 right-6 z-50 flex gap-2 p-2 bg-white/10 dark:bg-black/20 backdrop-blur-md rounded-full border border-white/20 dark:border-white/10">
//       {themes.map(({ name, icon: Icon, label }) => (
//         <Button
//           key={name}
//           variant="ghost"
//           size="icon"
//           onClick={() => changeTheme(name)}
//           className={`w-10 h-10 rounded-full transition-all duration-300 ${
//             theme === name 
//               ? 'bg-white/20 dark:bg-white/10 shadow-lg' 
//               : 'hover:bg-white/10 dark:hover:bg-white/5'
//           }`}
//           title={label}
//         >
//           <Icon className="w-4 h-4 text-gray-700 dark:text-gray-300" />
//         </Button>
//       ))}
//     </div>
//   );
// };


import React, { createContext, useContext, useEffect, useState } from 'react';
import { Moon, Sun, Monitor, MoreVertical } from 'lucide-react';
import { Button } from './ui/button';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);
    applyTheme(savedTheme);

    // Listen for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      if (theme === 'system') {
        applyTheme('system');
      }
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [theme]);

  const applyTheme = (newTheme) => {
    const root = document.documentElement;
    if (newTheme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';
      root.classList.toggle('dark', systemTheme === 'dark');
    } else {
      root.classList.toggle('dark', newTheme === 'dark');
    }
  };

  const changeTheme = (newTheme) => {
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    applyTheme(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, changeTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const ThemeToggle = ({ className }) => {
  const { theme, changeTheme } = useTheme();
  const [open, setOpen] = useState(false);

  const themes = [
    { name: 'dark', icon: Moon, label: 'Dark' },
    { name: 'light', icon: Sun, label: 'Light' },
    { name: 'system', icon: Monitor, label: 'System' },
  ];

  return (
    <div className={`relative ${className}`}>
      {/* Desktop (3 buttons inline) */}
      <div className="hidden md:flex gap-2 p-2 bg-white/10 dark:bg-black/20 backdrop-blur-md rounded-full border border-white/20 dark:border-white/10 ml-auto w-40 ">
        {themes.map(({ name, icon: Icon, label }) => (
          <Button
            key={name}
            variant="ghost"
            size="icon"
            onClick={() => changeTheme(name)}
            className={`w-10 h-10 rounded-full transition-all duration-300 ${
              theme === name
                ? 'bg-white/20 dark:bg-white/10 shadow-lg'
                : 'hover:bg-white/10 dark:hover:bg-white/5'
            }`}
            title={label}
          >
            <Icon className="w-4 h-4 text-gray-700 dark:text-gray-300" />
          </Button>
        ))}
      </div>

      <div className="md:hidden relative">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setOpen(!open)}
          className="w-10 h-10 rounded-full bg-white/10 dark:bg-black/20"
        >
          <MoreVertical className="w-5 h-5 text-gray-700 dark:text-gray-300" />
        </Button>

        {open && (
          <div className="absolute right-0 mt-2 w-32 bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg p-2 flex flex-col gap-2">
            {themes.map(({ name, icon: Icon, label }) => (
              <button
                key={name}
                onClick={() => {
                  changeTheme(name);
                  setOpen(false);
                }}
                className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm transition ${
                  theme === name
                    ? 'bg-indigo-500 text-white'
                    : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'
                }`}
              >
                <Icon className="w-4 h-4" /> {label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
