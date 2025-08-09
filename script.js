const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Function to set the theme
const setTheme = (theme) => {
    body.setAttribute('data-theme', theme);
};

// Check for user's preferred color scheme
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

// Set the initial theme based on user preference
if (prefersDarkScheme.matches) {
    setTheme('dark');
} else {
    setTheme('light');
}

// Listen for changes in the user's preference
prefersDarkScheme.addEventListener('change', (e) => {
    setTheme(e.matches ? 'dark' : 'light');
});

// Allow the user to manually toggle the theme
themeToggle.addEventListener('click', () => {
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
});