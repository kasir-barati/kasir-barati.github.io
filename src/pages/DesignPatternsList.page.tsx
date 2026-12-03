import { EntryList } from '../components/EntryList.component';
import { Page } from '../components/Page.component';
import designPatterns from '../data/design-patterns.json';

export function DesignPatternsList() {
    return (
        <Page title="Design Patterns">
            <EntryList
                entries={designPatterns}
                actionLabel="Read post"
            />
        </Page>
    );
}
