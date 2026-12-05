import { Theme, useMediaQuery } from '@mui/material';

import { DesktopNavbar } from './DesktopNavbar.component';
import { MobileNavbar } from './MobileNavbar.component';

export function Navbar() {
    const isDesktop = useMediaQuery(
        (theme: Theme) => theme.breakpoints.up('md'),
        { noSsr: true },
    );

    return isDesktop ? <DesktopNavbar /> : <MobileNavbar />;
}
