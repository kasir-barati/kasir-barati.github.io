import { Box, CssBaseline } from '@mui/material';
import { HashRouter, Route, Routes, useLocation } from 'react-router';

import { Navbar } from './components/Navbar.component';
import { navBarItems } from './components/navbar.items';
import { Notification } from './components/Notification.component';
import { collections } from './data/collections';
import { CollectionList } from './pages/CollectionList.page';
import { ThemeProvider } from './providers/Theme.provider';

function App() {
    return (
        <ThemeProvider>
            <HashRouter>
                <CssBaseline enableColorScheme />
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        height: '100dvh',
                    }}
                >
                    <Navbar />
                    <Main />
                </Box>
                <Notification />
            </HashRouter>
        </ThemeProvider>
    );
}

function Main() {
    const { pathname } = useLocation();

    return (
        // Keyed by pathname so every page starts scrolled to the top
        <Box
            key={pathname}
            component="main"
            sx={{ flex: '1 1 auto', minHeight: 0, overflowY: 'auto' }}
        >
            <Routes>
                {navBarItems.map((navBarItem) => (
                    <Route
                        key={navBarItem.href}
                        path={navBarItem.href}
                        element={navBarItem.component}
                    />
                ))}
                {collections.map((collection) => (
                    <Route
                        key={collection.path}
                        path={collection.path}
                        element={<CollectionList {...collection} />}
                    />
                ))}
            </Routes>
        </Box>
    );
}

export default App;
