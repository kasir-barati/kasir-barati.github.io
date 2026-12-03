import aws from './aws-flashcards.json';
import designPatterns from './design-patterns.json';
import golang from './golang-flashcards.json';
import postgres from './postgres-flashcards.json';
import react from './react-flashcards.json';

export const collections = [
    {
        path: '/aws-flashcards',
        title: 'AWS Flashcards',
        actionLabel: 'View flashcard',
        entries: aws,
    },
    {
        path: '/design-patterns',
        title: 'Design Patterns',
        actionLabel: 'Read post',
        entries: designPatterns,
    },
    {
        path: '/golang-flashcards',
        title: 'Golang Flashcards',
        actionLabel: 'View flashcard',
        entries: golang,
    },
    {
        path: '/postgres-flashcards',
        title: 'Postgres Flashcards',
        actionLabel: 'View flashcard',
        entries: postgres,
    },
    {
        path: '/react-flashcards',
        title: 'React Flashcards',
        actionLabel: 'View flashcard',
        entries: react,
    },
];
