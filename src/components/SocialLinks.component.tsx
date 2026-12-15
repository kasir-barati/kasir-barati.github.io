import FacebookIcon from '@mui/icons-material/Facebook';
import GitHubIcon from '@mui/icons-material/GitHub';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import RedditIcon from '@mui/icons-material/Reddit';
import XIcon from '@mui/icons-material/X';
import YouTubeIcon from '@mui/icons-material/YouTube';
import { IconButton, Stack, Tooltip } from '@mui/material';

import { AparatIcon } from './AparatIcon.component';
import { BloggerIcon } from './BloggerIcon.component';
import { DailymotionIcon } from './DailymotionIcon.component';
import { DevToIcon } from './DevtoIcon.component';
import { GmailIcon } from './GmailIcon.component';
import { MediumIcon } from './MediumIcon.component';
import { StackoverflowIcon } from './StackoverflowIcon.component';
import { ThreadsIcon } from './ThreadsIcon.component';
import { TikTokIcon } from './TikTok.component';

const socialLinks = [
    {
        title: 'LinkedIn',
        href: 'https://www.linkedin.com/in/kasir-barati/',
        icon: <LinkedInIcon />,
    },
    {
        title: 'GitHub',
        href: 'https://github.com/kasir-barati/',
        icon: <GitHubIcon />,
    },
    {
        title: 'Dev.to',
        href: 'https://dev.to/kasir-barati',
        icon: <DevToIcon />,
    },
    {
        title: 'Medium',
        href: 'https://medium.com/@kasir.barati',
        icon: <MediumIcon />,
    },
    {
        title: 'Blogger',
        href: 'https://kasir-barati.blogspot.com/',
        icon: <BloggerIcon />,
    },
    {
        title: 'Gmail',
        href: 'mailto:kasir.barati@gmail.com',
        icon: <GmailIcon />,
    },
    {
        title: 'YouTube',
        href: 'https://www.youtube.com/@kasir-barati',
        icon: <YouTubeIcon />,
    },
    {
        title: 'Dailymotion',
        href: 'https://www.dailymotion.com/user/kasir-barati',
        icon: <DailymotionIcon />,
    },
    {
        title: 'Aparat',
        href: 'https://www.aparat.com/node.js.developers.kh',
        icon: <AparatIcon />,
    },
    {
        title: 'Reddit',
        href: 'https://www.reddit.com/user/m-jawad-b-khorasani',
        icon: <RedditIcon />,
    },
    {
        title: 'Stackoverflow',
        href: 'https://stackoverflow.com/users/kasir-barati',
        icon: <StackoverflowIcon />,
    },
    {
        title: 'threads',
        href: 'https://www.threads.com/@node.js.developers.kh',
        icon: <ThreadsIcon />,
    },
    {
        title: 'X',
        href: 'https://x.com/kasir_barati',
        icon: <XIcon />,
    },
    {
        title: 'TikTok',
        href: 'https://www.tiktok.com/@kasir_barai',
        icon: <TikTokIcon />,
    },
    {
        title: 'Instagram',
        href: 'https://www.instagram.com/node.js.developers.kh/',
        icon: <InstagramIcon />,
    },
    {
        title: 'Facebook',
        href: 'https://www.facebook.com/kasirbarati',
        icon: <FacebookIcon />,
    },
];

export function SocialLinks() {
    return (
        <Stack
            direction="row"
            useFlexGap
            spacing={0.5}
            sx={{ justifyContent: 'center', flexWrap: 'wrap' }}
        >
            {socialLinks.map((link) => (
                <Tooltip key={link.title} title={link.title} arrow>
                    <IconButton
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={link.title}
                        sx={{
                            '&:hover': { color: 'primary.main' },
                        }}
                    >
                        {link.icon}
                    </IconButton>
                </Tooltip>
            ))}
        </Stack>
    );
}
