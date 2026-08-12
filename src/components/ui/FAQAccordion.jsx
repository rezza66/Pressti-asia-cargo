import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQAccordion = ({ items, variant = 'styled' }) => {
    const [openIndex, setOpenIndex] = useState(null);

    const toggle = (idx) => {
        setOpenIndex(openIndex === idx ? null : idx);
    };

    if (variant === 'simple') {
        // Simple variant (used in ImportExport page)
        return (
            <div className="space-y-4">
                {items.map((faq, idx) => (
                    <div key={idx} className="bg-white rounded-lg shadow-sm border border-neutral-200 overflow-hidden">
                        <button
                            className="w-full px-6 py-4 text-left flex justify-between items-center focus:outline-none"
                            onClick={() => toggle(idx)}
                        >
                            <span className="font-bold text-primary">{faq.question}</span>
                            {openIndex === idx ? (
                                <ChevronUp className="w-5 h-5 text-neutral-500 shrink-0" />
                            ) : (
                                <ChevronDown className="w-5 h-5 text-neutral-500 shrink-0" />
                            )}
                        </button>
                        {openIndex === idx && (
                            <div className="px-6 pb-4 text-neutral-600">
                                {faq.answer}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        );
    }

    // Styled variant (used in FAQ page)
    return (
        <div className="space-y-4">
            {items.map((faq, idx) => (
                <div
                    key={idx}
                    className={`bg-white rounded-xl border transition-all duration-300 overflow-hidden ${openIndex === idx ? 'border-primary shadow-md' : 'border-neutral-200 shadow-sm hover:border-primary/50'
                        }`}
                >
                    <button
                        className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                        onClick={() => toggle(idx)}
                    >
                        <span className={`font-bold text-lg pr-8 ${openIndex === idx ? 'text-primary' : 'text-neutral-800'}`}>
                            {faq.question}
                        </span>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors duration-300 ${openIndex === idx ? 'bg-primary text-white' : 'bg-neutral-100 text-neutral-500'
                            }`}>
                            {openIndex === idx ? (
                                <ChevronUp className="w-5 h-5" />
                            ) : (
                                <ChevronDown className="w-5 h-5" />
                            )}
                        </div>
                    </button>

                    <div
                        className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openIndex === idx ? 'max-h-96 pb-6 opacity-100' : 'max-h-0 opacity-0'
                            }`}
                    >
                        <p className="text-neutral-600 leading-relaxed border-t border-neutral-100 pt-4">
                            {faq.answer}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default FAQAccordion;
