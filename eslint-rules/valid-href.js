import { existsSync } from 'node:fs';
import { basename, join } from 'node:path';

const publicDirectory = join(import.meta.dirname, '../public');

export default {
    meta: {
        type: 'problem',
        messages: {
            directory: 'href must start with "{{prefix}}".',
            missing: 'public{{href}} does not exist.',
        },
    },
    create(context) {
        const name = basename(context.filename, '.json');
        const prefix = name.endsWith('-flashcards')
            ? `/${name}/`
            : '';

        return {
            Member(node) {
                if (node.name.value !== 'href') return;

                const { value: href, loc } = node.value;

                if (!href.startsWith(prefix)) {
                    context.report({
                        loc,
                        messageId: 'directory',
                        data: { prefix },
                    });
                    return;
                }

                if (!href.startsWith('/')) return;
                if (existsSync(join(publicDirectory, href))) return;

                context.report({
                    loc,
                    messageId: 'missing',
                    data: { href },
                });
            },
        };
    },
};
