import { EntryList } from '../components/EntryList.component';
import { Page } from '../components/Page.component';
import { collections } from '../data/collections';

export function CollectionList({
    title,
    entries,
    actionLabel,
}: (typeof collections)[number]) {
    return (
        <Page title={title}>
            <EntryList entries={entries} actionLabel={actionLabel} />
        </Page>
    );
}
