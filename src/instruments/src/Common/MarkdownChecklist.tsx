import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface MarkdownChecklistProps {
    content: string;
}

export const MarkdownChecklist = ({
    content,
}: MarkdownChecklistProps) => {

    const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

    const toggleItem = (index: number) => {
        setCheckedItems(prev => ({
            ...prev,
            [index]: !prev[index],
        }));
    };

    let checkboxIndex = 0;

    return (
        <div className="markdown-checklist">
            <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                    input: ({ checked, ...props }) => {
                        const index = checkboxIndex++;

                        return (
                            <input
                                type="checkbox"
                                checked={checkedItems[index] ?? false}
                                onChange={() => toggleItem(index)}
                            />
                        );
                    },
                }}
            >
                {content}
            </ReactMarkdown>
        </div>
    );
};