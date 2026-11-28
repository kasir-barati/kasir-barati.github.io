import { EntryList } from '../components/EntryList.component';
import { Page } from '../components/Page.component';
import flashcards from '../data/postgres-flashcards.json';

export function PostgresFlashcardsList() {
    return (
        <Page title="Postgres Flashcards">
            <EntryList
                entries={flashcards}
                actionLabel="View flashcard"
            />
        </Page>
    );
}
