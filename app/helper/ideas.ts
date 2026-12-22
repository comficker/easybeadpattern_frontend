// "Ideas" hubs: themed picks from the pattern library, one section per theme.
// Each section shows real patterns from that theme (filtered to proper,
// multi-colour pieces), so the page is a way into the catalog, not an essay.

type Level = 'easy' | 'medium' | 'hard'

export interface IdeaSection {
    title: string
    text: string
    tag?: string
    level?: Level
    sort?: 'small' | 'large'
}

export interface IdeaPage {
    slug: string
    // Opens the pattern as this craft (?craft=).
    craft?: 'kandi' | 'pony'
    h1: string
    intro: string
    metaTitle: string
    metaDescription: string
    maker: { to: string; label: string }
    sections: IdeaSection[]
    faq: { q: string; a: string }[]
}

export const IDEA_PAGES: IdeaPage[] = [
    {
        slug: 'perler-bead-ideas',
        h1: 'Perler bead ideas',
        intro: 'Things to make next, picked from the free pattern library and grouped by theme. Every one opens with a Perler colour list, a bead count and a printable page per board.',
        metaTitle: 'Perler bead ideas: easy, cute and themed patterns',
        metaDescription: 'Perler bead ideas by theme: easy first projects, animals, food, Christmas, Halloween and more. Each opens as a free pattern with Perler colours and counts.',
        maker: {to: '/perler-bead-pattern-maker', label: 'Turn your own picture into a Perler pattern'},
        sections: [
            {title: 'Easy ideas for a first project', level: 'easy', text: 'Up to 16 × 16 beads and a handful of colours: one sitting, one small board.'},
            {title: 'Animals', tag: 'animal', text: 'Pets, farm animals and wild ones, most small enough for a magnet or a keyring.'},
            {title: 'Cats', tag: 'cat', text: 'Sitting, sleeping and standing cats.'},
            {title: 'Dogs', tag: 'dog', text: 'Pups, hounds and bulldogs.'},
            {title: 'Food', tag: 'food', text: 'Snacks and dishes that work as coasters or fridge magnets.'},
            {title: 'Fruit', tag: 'fruit', text: 'Bright, simple shapes with few colours, good for children.'},
            {title: 'Desserts', tag: 'dessert', text: 'Cakes, pies and sweets.'},
            {title: 'Monsters', tag: 'monster', text: 'Odd little creatures with big eyes.'},
            {title: 'Halloween', tag: 'halloween', text: 'Ghosts, vampires and other costume ideas.'},
            {title: 'Christmas', tag: 'christmas', text: 'Ornaments, stockings and snowmen to hang on the tree.'},
        ],
        faq: [
            {q: 'What is a good first Perler project?', a: 'Something that fits on one small board with five or six colours: a piece of fruit, a heart or a small animal. The easy section above only lists patterns that size.'},
            {q: 'What can I make with the finished pieces?', a: 'Magnets, keyrings, coasters, ornaments and wall art. Glue a magnet to the back, or put a keyring through a bead on the edge before ironing.'},
            {q: 'Can I use Hama or Artkal beads for these?', a: 'Yes. Open any pattern and switch the brand: the colour list and the PDF change to that brand\'s codes.'},
        ],
    },
    {
        slug: 'hama-bead-ideas',
        h1: 'Hama bead ideas',
        intro: 'Free patterns for Hama Midi beads, picked by theme. Each one gives the Hama colour codes, how many beads of each, and a page for every pegboard.',
        metaTitle: 'Hama bead ideas: free patterns by theme',
        metaDescription: 'Hama bead ideas for every season: easy patterns, animals, birds, flowers, food, Christmas and more, each with Hama colour codes, counts and printable boards.',
        maker: {to: '/hama-bead-pattern-maker', label: 'Turn your own picture into a Hama pattern'},
        sections: [
            {title: 'Easy Hama patterns', level: 'easy', text: 'Small and few colours: right for children and a first go.'},
            {title: 'Birds', tag: 'bird', text: 'Chicks, hens, geese and garden birds.'},
            {title: 'Flowers', tag: 'flower', text: 'Single blooms and bouquets for spring.'},
            {title: 'Cute', tag: 'cute', text: 'Round faces and soft colours.'},
            {title: 'Fruit', tag: 'fruit', text: 'Strawberries, peaches and pineapples.'},
            {title: 'Food', tag: 'food', text: 'Sweets, meals and drinks in miniature.'},
            {title: 'Christmas', tag: 'christmas', text: 'Tree decorations and little gifts.'},
            {title: 'Bigger projects', sort: 'large', text: 'For when one board is not enough: more beads, more colours, more boards.'},
        ],
        faq: [
            {q: 'Are Hama and Perler beads the same size?', a: 'Hama Midi and Perler are both 5 mm and fit the same pegboards, but the colours are not the same, so a pattern needs matching again. Pick Hama in any pattern and it is.'},
            {q: 'Which Hama beads do I need for these patterns?', a: 'Hama Midi (5 mm). Every pattern lists the H codes and how many of each.'},
            {q: 'Can I make these with Hama Mini beads?', a: 'Yes, the layout is the same, the piece is just about half the size. Check the colour range: Hama Mini has fewer colours than Midi.'},
        ],
    },
    {
        slug: 'kandi-bracelet-ideas',
        craft: 'kandi',
        h1: 'Kandi bracelet ideas',
        intro: 'Patterns that read well as a kandi cuff: small, bold and few colours. Each opens in the kandi maker with pony bead colours and a row-by-row chart.',
        metaTitle: 'Kandi bracelet ideas: cuff patterns to make',
        metaDescription: 'Kandi bracelet ideas from the free pattern library: cute faces, animals, fruit and spooky ones, each opened as a kandi cuff with pony beads and row counts.',
        maker: {to: '/kandi-pattern-maker', label: 'Make a kandi pattern from your own picture'},
        sections: [
            {title: 'Easy kandi cuffs', level: 'easy', text: 'Small enough to fit around a wrist in a few rows.'},
            {title: 'Cute', tag: 'cute', text: 'Round faces and pastel colours.'},
            {title: 'Animals', tag: 'animal', text: 'Cats, dogs and other animals.'},
            {title: 'Fruit', tag: 'fruit', text: 'One fruit, two or three colours.'},
            {title: 'Monsters', tag: 'monster', text: 'Fun for a rave or a festival.'},
            {title: 'Halloween', tag: 'halloween', text: 'Ghosts and vampires.'},
        ],
        faq: [
            {q: 'What beads are used for kandi?', a: 'Pony beads, usually 6 × 9 mm, strung on stretchy cord. The pattern uses a pony bead palette, so the colours are ones you can buy.'},
            {q: 'How wide should a kandi cuff be?', a: 'Count the beads around the wrist: often 20 to 30. A small pattern fits on the front of the cuff and the rest is background.'},
            {q: 'Can I make these as perler beads instead?', a: 'Yes. Open the pattern and switch the craft to fuse beads.'},
        ],
    },
    {
        slug: 'pony-bead-patterns',
        craft: 'pony',
        h1: 'Pony bead patterns',
        intro: 'Free patterns to make with pony beads, picked by theme. Each opens in the pony bead maker with a colour list and a row-by-row chart.',
        metaTitle: 'Pony bead patterns: free ideas by theme',
        metaDescription: 'Free pony bead patterns: easy ones, animals, fruit, flowers and Christmas, each with pony bead colours, a bead count and a row-by-row chart to print.',
        maker: {to: '/pony-bead-pattern-maker', label: 'Make a pony bead pattern from a picture'},
        sections: [
            {title: 'Easy pony bead patterns', level: 'easy', text: 'Few rows and few colours, good for children.'},
            {title: 'Animals', tag: 'animal', text: 'Small animals that work as keyrings and bag charms.'},
            {title: 'Fruit', tag: 'fruit', text: 'Simple shapes in bright colours.'},
            {title: 'Flowers', tag: 'flower', text: 'Spring flowers in a few colours.'},
            {title: 'Christmas', tag: 'christmas', text: 'Ornaments for the tree.'},
            {title: 'Birds', tag: 'bird', text: 'Chicks and garden birds.'},
        ],
        faq: [
            {q: 'What size are pony beads?', a: 'Usually 6 × 9 mm with a large hole, which makes them easy for small hands to string.'},
            {q: 'How do I follow a pony bead pattern?', a: 'Row by row: the chart lists each row as runs of one colour, in the order you string them.'},
            {q: 'Can I use these for a kandi cuff?', a: 'Yes. Open the pattern and pick kandi as the craft.'},
        ],
    },
]

export const ideaBySlug = (slug: string) => IDEA_PAGES.find(p => p.slug === slug) ?? null
