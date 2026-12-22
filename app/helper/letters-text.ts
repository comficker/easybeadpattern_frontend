// Labels of the bead letters tool, per language. English is the default;
// translated letter pages pass their own.
export interface LettersText {
    text: string
    count: (n: number) => string
    placeholder: string
    hint: string
    leftOut: string
    examples: string[]
    examplesLabel: string
    colours: string
    letters: string
    background: string
    swap: string
    spacing: string
    border: string
    fallbackTitle: string
}

export const LETTERS_EN: LettersText = {
    text: 'Text',
    count: n => `${n} letter${n === 1 ? '' : 's'}`,
    placeholder: 'Type a word',
    hint: 'New line for a second row. Type <3 for a heart.',
    leftOut: 'Left out:',
    examples: ['PLUR', 'LOVE', 'BFF', 'HELLO', 'I <3 U', 'TEAM\nBRIDE'],
    examplesLabel: 'Examples',
    colours: 'Colours',
    letters: 'Letters',
    background: 'Background',
    swap: 'Swap letter and background colours',
    spacing: 'Space between letters',
    border: 'Border',
    fallbackTitle: 'Bead letters',
}
