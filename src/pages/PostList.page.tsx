import { Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import { EntryList } from '../components/EntryList.component';
import { Page } from '../components/Page.component';
import awsFlashcards from '../data/aws-flashcards.json';
import designPatterns from '../data/design-patterns.json';
import golangFlashcards from '../data/golang-flashcards.json';
import posts from '../data/posts.json';
import postgresFlashcards from '../data/postgres-flashcards.json';
import reactFlashcards from '../data/react-flashcards.json';
import { searchPosts } from '../utils/postsSearch';

export function PostList() {
    const [searchParams] = useSearchParams();
    const query = searchParams.get('q') ?? '';
    const [search, setSearch] = useState({
        query: '',
        results: posts,
    });
    const isSearching = search.query !== query;

    useEffect(() => {
        let isCurrent = true;
        const searchTargets = query.trim()
            ? [
                  ...posts,
                  ...awsFlashcards,
                  ...designPatterns,
                  ...golangFlashcards,
                  ...postgresFlashcards,
                  ...reactFlashcards,
              ]
            : posts;

        searchPosts(searchTargets, query).then((results) => {
            if (isCurrent) {
                setSearch({ query, results });
            }
        });

        return () => {
            isCurrent = false;
        };
    }, [query]);

    return <Page title="My Posts">{renderResults()}</Page>;

    function renderResults() {
        if (isSearching) {
            return <Typography>Searching...</Typography>;
        }

        if (query && search.results.length === 0) {
            return (
                <Typography>
                    No posts found for &quot;{query}&quot;
                </Typography>
            );
        }

        return (
            <EntryList
                entries={search.results}
                actionLabel="Read more"
            />
        );
    }
}
