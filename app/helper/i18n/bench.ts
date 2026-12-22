// Words of the pattern workbench (settings, canvas tools, bead list, save and
// build dialogs) and of the footer's legal line, per language.
//
// The English site keeps the strings it always had (BENCH.en). A translated
// page provides its language with `provide(BENCH_KEY, BENCH[locale])`; every
// component under it reads them with useBench(). Pages on the translated site
// only offer fuse beads, so only bead units are translated here.
import type {InjectionKey} from 'vue'
import type {Locale} from './locales'

export interface BenchText {
    // Number formatting.
    lang: string
    // The header's account link when signed out.
    signIn: string
    beads: string
    width: string
    beadCount: (n: number) => string
    oneBoard: string
    colours: string
    upTo: (n: number) => string
    dither: string
    removeBg: string
    more: string
    special: string
    onlyMine: (n: number) => string
    pickMine: string
    editMine: string
    brightness: string
    contrast: string
    saturation: string
    resetImage: string
    editTools: string
    tool: string
    tools: Record<'select' | 'brush' | 'eraser' | 'fill', { label: string; title: string }>
    brushColour: (name: string) => string
    chooseBrush: string
    colour: string
    undo: string
    redo: string
    paintWith: (name: string) => string
    dropTitle: string
    dropText: string
    chooseImage: string
    chooseImageAria: string
    notImage: string
    unreadable: string
    cell: (row: number, col: number) => string
    empty: string
    zoom: string
    zoomOut: string
    zoomIn: string
    fit: string
    view: string
    showBeads: string
    showFlat: string
    anotherImage: string
    split: (n: number) => string
    pdf: string
    save: string
    saveTitle: string
    build: string
    buildTitle: string
    png: string
    pngTitle: string
    noBoard: string
    noBoardTitle: string
    untitled: string
    canvasAria: (w: number, h: number) => string
    list: {
        toBuy: string
        total: (beads: number, colours: number) => string
        aria: (brand: string) => string
        addImage: string
        swap: (code: string) => string
        remove: (n: number) => string
        removeAll: (n: number) => string
        pickInstead: (brand: string) => string
        use: (name: string) => string
    }
    size: {
        dims: (w: number, h: number) => string
        boards: (n: number) => string
        beads: (n: number) => string
        about: (w: string, h: string) => string
    }
    inventory: {
        title: (brand: string) => string
        picked: (a: number, b: number) => string
        close: string
        selectAll: string
        clear: string
        done: string
    }
    pick: { custom: string; none: string; noBeads: string; aria: (label: string) => string }
    saveDialog: {
        title: string
        signIn: string
        keptHere: string
        google: string
        status: Record<'draft' | 'pending' | 'public', string>
        saved: string
        myPatterns: string
        keepEditing: string
        name: string
        description: string
        optional: string
        tags: string
        commaSep: string
        tagsHint: string
        share: string
        saving: string
        signedInAs: (u: string) => string
        errName: string
        errSession: string
        errFailed: string
    }
    buildMode: {
        aria: (title: string) => string
        close: string
        closeAria: string
        placed: (a: number, b: number, pct: number) => string
        reset: string
        resetTitle: string
        confirm: string
        board: string
        boardN: (label: string) => string
        prev: string
        next: string
        left: (n: number) => string
        done: string
        rowRuns: string
        coloursHere: string
        skip: string
        markColour: string
        unmarkColour: string
        rowDone: string
        boardDone: string
        unmarkRow: string
        unmarkBoard: string
        hint: string
    }
    footer: { privacy: string; terms: string; dmca: string; creditBefore: string; creditAfter: string }
}

export const BENCH_KEY: InjectionKey<BenchText> = Symbol('bench')

// "Zoom out (−)" → "Zoom out": button names without the shortcut.
export const bare = (title: string) => title.replace(/\s*\([^)]*\)\s*$/, '')

const s = (n: number, one: string, many: string) => (n === 1 ? one : many)
// Polish: 1 koralik, 2–4 koraliki, 5+ koralików (but 12–14 koralików).
const pl3 = (n: number, one: string, few: string, many: string) => {
    if (n === 1) return one
    const d = n % 10, h = n % 100
    return d >= 2 && d <= 4 && (h < 12 || h > 14) ? few : many
}
const num = (lang: string) => (n: number) => n.toLocaleString(lang)

const en: BenchText = {
    lang: 'en',
    signIn: 'Sign in',
    beads: 'Beads', width: 'Width', beadCount: n => `${n} ${s(n, 'bead', 'beads')}`, oneBoard: '1 board',
    colours: 'Colours', upTo: n => `up to ${n}`,
    dither: 'Blend colours (dithering)', removeBg: 'Remove background', more: 'More options',
    special: 'Allow clear, glitter and neon beads', onlyMine: n => `Only colours I have (${n})`,
    pickMine: 'Pick my colours', editMine: 'Edit my colours',
    brightness: 'Brightness', contrast: 'Contrast', saturation: 'Saturation', resetImage: 'Reset image',
    editTools: 'Edit tools', tool: 'Tool',
    tools: {
        select: {label: 'Select', title: 'Select a colour (V)'},
        brush: {label: 'Brush', title: 'Brush (B). Alt-click picks a colour.'},
        eraser: {label: 'Eraser', title: 'Eraser (E)'},
        fill: {label: 'Fill', title: 'Fill a connected area (F)'},
    },
    brushColour: n => `Brush colour: ${n}`, chooseBrush: 'Choose a brush colour', colour: 'Colour',
    undo: 'Undo (Ctrl+Z)', redo: 'Redo (Ctrl+Shift+Z)', paintWith: n => `Paint with ${n}`,
    dropTitle: 'Drop an image here',
    dropText: 'Or click to choose one, or paste from the clipboard. JPG, PNG or WebP. Your image stays in your browser.',
    chooseImage: 'Choose image', chooseImageAria: 'Choose an image',
    notImage: 'That file is not an image. Use a JPG, PNG or WebP.', unreadable: 'This image could not be read. Try another file.',
    cell: (r, c) => `Row ${r}, column ${c}`, empty: 'empty',
    zoom: 'Zoom', zoomOut: 'Zoom out (−)', zoomIn: 'Zoom in (+)', fit: 'Fit to view (0)',
    view: 'View', showBeads: 'Show beads', showFlat: 'Show flat colours', anotherImage: 'Use another image',
    split: n => `Patterns are split into ${n} × ${n} pegboards.`,
    pdf: 'Download PDF pattern', save: 'Save', saveTitle: 'Save to your account', build: 'Build', buildTitle: 'Track beads as you place them',
    png: 'PNG', pngTitle: 'Pattern sheet with the colour list', noBoard: 'No board', noBoardTitle: 'Beads only, transparent background',
    untitled: 'Bead pattern', canvasAria: (w, h) => `Bead pattern, ${w} by ${h} beads`,
    list: {
        toBuy: 'Beads to buy', total: (b, c) => `${b.toLocaleString('en')} ${s(b, 'bead', 'beads')}, ${c} ${s(c, 'colour', 'colours')}`,
        aria: b => `${b} colours in this pattern`, addImage: 'Add an image to see what you need.',
        swap: c => `Swap ${c}`, remove: n => `Remove ${n}`, removeAll: n => `Remove all ${n}`,
        pickInstead: b => `Pick the ${b} colour to use instead.`, use: n => `Use ${n}`,
    },
    size: {
        dims: (w, h) => `${w} × ${h} beads`, boards: n => `${n} ${s(n, 'board', 'boards')}`,
        beads: n => `${n.toLocaleString('en')} ${s(n, 'bead', 'beads')}`, about: (w, h) => `about ${w} × ${h} cm`,
    },
    inventory: {
        title: b => `My ${b} colours`, picked: (a, b) => `${a} of ${b} picked. Patterns can then use only these.`,
        close: 'Close', selectAll: 'Select all', clear: 'Clear', done: 'Done',
    },
    pick: {custom: 'Custom', none: 'None', noBeads: 'No beads', aria: l => `${l} colour`},
    saveDialog: {
        title: 'Save pattern',
        signIn: 'Sign in to keep your patterns in your account, open them on any device and share them in the library.',
        keptHere: 'Your work here is kept in this browser while you sign in.', google: 'Sign in with Google',
        status: {
            draft: 'Saved to your patterns. Only you can see it.',
            pending: 'Saved and sent for review. It appears in the library once approved.',
            public: 'Saved and published in the library.',
        },
        saved: 'Saved.', myPatterns: 'My patterns', keepEditing: 'Keep editing',
        name: 'Name', description: 'Description', optional: 'optional', tags: 'Tags', commaSep: 'comma separated',
        tagsHint: 'cat, cute, animal', share: 'Share in the pattern library (reviewed before it appears)',
        saving: 'Saving…', signedInAs: u => `Signed in as ${u}`,
        errName: 'Give the pattern a name.', errSession: 'Your session ended. Sign in again.', errFailed: 'Saving failed. Try again in a moment.',
    },
    buildMode: {
        aria: t => `Build ${t}`, close: 'Close (Esc)', closeAria: 'Close build mode',
        placed: (a, b, p) => `${a} of ${b} placed, ${p}%`, reset: 'Reset', resetTitle: 'Clear all progress',
        confirm: 'Clear all progress on this pattern?', board: 'Board', boardN: l => `Board ${l}`,
        prev: 'Previous (←)', next: 'Next (→)', left: n => `${n} left`, done: 'done',
        rowRuns: 'Beads in this row, in order', coloursHere: 'Colours here', skip: 'skip',
        markColour: 'Mark this colour placed', unmarkColour: 'Unmark this colour',
        rowDone: 'Row done', boardDone: 'Board done', unmarkRow: 'Unmark row', unmarkBoard: 'Unmark board',
        hint: 'Tap a bead to mark it placed. Pick a colour to see only its beads.',
    },
    footer: {
        privacy: 'Privacy', terms: 'Terms', dmca: 'DMCA', creditBefore: 'Bead colours from',
        creditAfter: '(MIT). DMC floss numbers from our own reference table. Perler, Hama, Artkal, Nabbi, MARD, DMC, Miyuki and Toho are trademarks of their owners; this site is not affiliated with them.',
    },
}

const deN = num('de')
const de: BenchText = {
    lang: 'de',
    signIn: 'Anmelden',
    beads: 'Perlen', width: 'Breite', beadCount: n => `${n} ${s(n, 'Perle', 'Perlen')}`, oneBoard: '1 Platte',
    colours: 'Farben', upTo: n => `bis ${n}`,
    dither: 'Farben mischen (Dithering)', removeBg: 'Hintergrund entfernen', more: 'Weitere Optionen',
    special: 'Transparente, Glitzer- und Neonperlen erlauben', onlyMine: n => `Nur meine Farben (${n})`,
    pickMine: 'Meine Farben wählen', editMine: 'Meine Farben bearbeiten',
    brightness: 'Helligkeit', contrast: 'Kontrast', saturation: 'Sättigung', resetImage: 'Bild zurücksetzen',
    editTools: 'Bearbeiten', tool: 'Werkzeug',
    tools: {
        select: {label: 'Auswählen', title: 'Farbe auswählen (V)'},
        brush: {label: 'Pinsel', title: 'Pinsel (B). Alt-Klick nimmt eine Farbe auf.'},
        eraser: {label: 'Radierer', title: 'Radierer (E)'},
        fill: {label: 'Füllen', title: 'Zusammenhängende Fläche füllen (F)'},
    },
    brushColour: n => `Pinselfarbe: ${n}`, chooseBrush: 'Pinselfarbe wählen', colour: 'Farbe',
    undo: 'Rückgängig (Strg+Z)', redo: 'Wiederholen (Strg+Umschalt+Z)', paintWith: n => `Mit ${n} malen`,
    dropTitle: 'Bild hier ablegen',
    dropText: 'Oder klicken und eines auswählen, oder aus der Zwischenablage einfügen. JPG, PNG oder WebP. Dein Bild bleibt in deinem Browser.',
    chooseImage: 'Bild wählen', chooseImageAria: 'Ein Bild wählen',
    notImage: 'Diese Datei ist kein Bild. Nimm ein JPG, PNG oder WebP.', unreadable: 'Dieses Bild ließ sich nicht lesen. Versuch eine andere Datei.',
    cell: (r, c) => `Reihe ${r}, Spalte ${c}`, empty: 'leer',
    zoom: 'Zoom', zoomOut: 'Verkleinern (−)', zoomIn: 'Vergrößern (+)', fit: 'Einpassen (0)',
    view: 'Ansicht', showBeads: 'Perlen zeigen', showFlat: 'Flache Farben zeigen', anotherImage: 'Anderes Bild nehmen',
    split: n => `Vorlagen werden auf Stiftplatten mit ${n} × ${n} Stiften verteilt.`,
    pdf: 'PDF herunterladen', save: 'Speichern', saveTitle: 'In deinem Konto speichern', build: 'Stecken', buildTitle: 'Perlen beim Stecken abhaken',
    png: 'PNG', pngTitle: 'Vorlagenblatt mit Farbliste', noBoard: 'Ohne Platte', noBoardTitle: 'Nur die Perlen, transparenter Hintergrund',
    untitled: 'Bügelperlen-Vorlage', canvasAria: (w, h) => `Bügelperlen-Vorlage, ${w} mal ${h} Perlen`,
    list: {
        toBuy: 'Einkaufsliste', total: (b, c) => `${deN(b)} ${s(b, 'Perle', 'Perlen')}, ${c} ${s(c, 'Farbe', 'Farben')}`,
        aria: b => `${b}-Farben in dieser Vorlage`, addImage: 'Füge ein Bild hinzu, dann siehst du, was du brauchst.',
        swap: c => `${c} tauschen`, remove: n => `${n} entfernen`, removeAll: n => `Alle ${n} entfernen`,
        pickInstead: b => `Wähle die ${b}-Farbe, die stattdessen hinein soll.`, use: n => `${n} verwenden`,
    },
    size: {
        dims: (w, h) => `${w} × ${h} Perlen`, boards: n => `${n} ${s(n, 'Platte', 'Platten')}`,
        beads: n => `${deN(n)} ${s(n, 'Perle', 'Perlen')}`, about: (w, h) => `ca. ${w} × ${h} cm`,
    },
    inventory: {
        title: b => `Meine ${b}-Farben`, picked: (a, b) => `${a} von ${b} ausgewählt. Vorlagen können dann nur diese verwenden.`,
        close: 'Schließen', selectAll: 'Alle auswählen', clear: 'Leeren', done: 'Fertig',
    },
    pick: {custom: 'Eigene', none: 'Keine', noBeads: 'Keine Perlen', aria: l => `Farbe: ${l}`},
    saveDialog: {
        title: 'Vorlage speichern',
        signIn: 'Melde dich an, um deine Vorlagen im Konto zu behalten, auf jedem Gerät zu öffnen und in der Bibliothek zu teilen.',
        keptHere: 'Deine Arbeit bleibt in diesem Browser, während du dich anmeldest.', google: 'Mit Google anmelden',
        status: {
            draft: 'In deinen Vorlagen gespeichert. Nur du siehst sie.',
            pending: 'Gespeichert und zur Prüfung gesendet. Nach der Freigabe erscheint sie in der Bibliothek.',
            public: 'Gespeichert und in der Bibliothek veröffentlicht.',
        },
        saved: 'Gespeichert.', myPatterns: 'Meine Vorlagen', keepEditing: 'Weiter bearbeiten',
        name: 'Name', description: 'Beschreibung', optional: 'optional', tags: 'Schlagwörter', commaSep: 'mit Komma getrennt',
        tagsHint: 'katze, süß, tier', share: 'In der Vorlagen-Bibliothek teilen (wird vorher geprüft)',
        saving: 'Speichert …', signedInAs: u => `Angemeldet als ${u}`,
        errName: 'Gib der Vorlage einen Namen.', errSession: 'Deine Sitzung ist abgelaufen. Melde dich erneut an.', errFailed: 'Speichern fehlgeschlagen. Versuch es gleich noch einmal.',
    },
    buildMode: {
        aria: t => `${t} stecken`, close: 'Schließen (Esc)', closeAria: 'Steckmodus schließen',
        placed: (a, b, p) => `${a} von ${b} gesteckt, ${p} %`, reset: 'Zurücksetzen', resetTitle: 'Gesamten Fortschritt löschen',
        confirm: 'Gesamten Fortschritt dieser Vorlage löschen?', board: 'Platte', boardN: l => `Platte ${l}`,
        prev: 'Zurück (←)', next: 'Weiter (→)', left: n => `${n} übrig`, done: 'fertig',
        rowRuns: 'Perlen in dieser Reihe, der Reihe nach', coloursHere: 'Farben hier', skip: 'frei',
        markColour: 'Diese Farbe als gesteckt markieren', unmarkColour: 'Markierung dieser Farbe aufheben',
        rowDone: 'Reihe fertig', boardDone: 'Platte fertig', unmarkRow: 'Reihe zurücksetzen', unmarkBoard: 'Platte zurücksetzen',
        hint: 'Tippe auf eine Perle, um sie als gesteckt zu markieren. Wähle eine Farbe, um nur ihre Perlen zu sehen.',
    },
    footer: {
        privacy: 'Datenschutz', terms: 'Nutzungsbedingungen', dmca: 'DMCA', creditBefore: 'Perlenfarben von',
        creditAfter: '(MIT). DMC-Garnnummern aus unserer eigenen Tabelle. Perler, Hama, Artkal, Nabbi, MARD, DMC, Miyuki und Toho sind Marken ihrer Inhaber; diese Seite steht in keiner Verbindung zu ihnen.',
    },
}

const jaN = num('ja')
const ja: BenchText = {
    lang: 'ja',
    signIn: 'ログイン',
    beads: 'ビーズ', width: '横幅', beadCount: n => `${n} ビーズ`, oneBoard: 'プレート 1 枚',
    colours: '色数', upTo: n => `最大 ${n} 色`,
    dither: '色を混ぜる（ディザリング）', removeBg: '背景を消す', more: 'その他の設定',
    special: 'クリア・ラメ・ネオンのビーズも使う', onlyMine: n => `持っている色だけ使う（${n}）`,
    pickMine: '持っている色を選ぶ', editMine: '持っている色を編集',
    brightness: '明るさ', contrast: 'コントラスト', saturation: '彩度', resetImage: '画像の調整を戻す',
    editTools: '編集ツール', tool: 'ツール',
    tools: {
        select: {label: '選択', title: '色を選択（V）'},
        brush: {label: 'ブラシ', title: 'ブラシ（B）。Alt クリックで色を拾います。'},
        eraser: {label: '消しゴム', title: '消しゴム（E）'},
        fill: {label: '塗りつぶし', title: 'つながった範囲を塗りつぶす（F）'},
    },
    brushColour: n => `ブラシの色：${n}`, chooseBrush: 'ブラシの色を選ぶ', colour: '色',
    undo: '元に戻す（Ctrl+Z）', redo: 'やり直す（Ctrl+Shift+Z）', paintWith: n => `${n} で塗る`,
    dropTitle: 'ここに画像をドロップ',
    dropText: 'クリックして選ぶか、クリップボードから貼り付けてください。JPG・PNG・WebP に対応。画像はブラウザの外に送られません。',
    chooseImage: '画像を選ぶ', chooseImageAria: '画像を選ぶ',
    notImage: '画像ファイルではありません。JPG・PNG・WebP を使ってください。', unreadable: 'この画像は読み込めませんでした。別のファイルでお試しください。',
    cell: (r, c) => `${r} 行目、${c} 列目`, empty: '空き',
    zoom: '拡大縮小', zoomOut: '縮小（−）', zoomIn: '拡大（+）', fit: '全体を表示（0）',
    view: '表示', showBeads: 'ビーズで表示', showFlat: '色だけで表示', anotherImage: '別の画像を使う',
    split: n => `図案は ${n} × ${n} のプレートに分けて表示されます。`,
    pdf: 'PDF 図案をダウンロード', save: '保存', saveTitle: 'アカウントに保存', build: '並べる', buildTitle: '並べたビーズにチェックを付ける',
    png: 'PNG', pngTitle: '色リスト付きの図案シート', noBoard: 'プレートなし', noBoardTitle: 'ビーズだけ、背景は透明',
    untitled: 'アイロンビーズ図案', canvasAria: (w, h) => `アイロンビーズ図案、${w} × ${h} ビーズ`,
    list: {
        toBuy: '必要なビーズ', total: (b, c) => `${jaN(b)} 個、${c} 色`,
        aria: b => `この図案の ${b} の色`, addImage: '画像を入れると、必要なビーズが表示されます。',
        swap: c => `${c} を置き換え`, remove: n => `${n} 個を消す`, removeAll: n => `${n} 個をすべて消す`,
        pickInstead: b => `代わりに使う ${b} の色を選んでください。`, use: n => `${n} を使う`,
    },
    size: {
        dims: (w, h) => `${w} × ${h} ビーズ`, boards: n => `プレート ${n} 枚`,
        beads: n => `${jaN(n)} 個`, about: (w, h) => `約 ${w} × ${h} cm`,
    },
    inventory: {
        title: b => `持っている ${b} の色`, picked: (a, b) => `${b} 色中 ${a} 色を選択中。図案はこの色だけで作れます。`,
        close: '閉じる', selectAll: 'すべて選ぶ', clear: 'クリア', done: '完了',
    },
    pick: {custom: 'カスタム', none: 'なし', noBeads: 'ビーズなし', aria: l => `${l}の色`},
    saveDialog: {
        title: '図案を保存',
        signIn: 'ログインすると、図案をアカウントに保存して、どの端末からでも開いたり、ライブラリで公開したりできます。',
        keptHere: 'ログインのあいだも、作業中の図案はこのブラウザに残ります。', google: 'Google でログイン',
        status: {
            draft: 'あなたの図案に保存しました。見られるのはあなただけです。',
            pending: '保存して審査に送りました。承認されるとライブラリに表示されます。',
            public: '保存して、ライブラリで公開しました。',
        },
        saved: '保存しました。', myPatterns: 'わたしの図案', keepEditing: '編集を続ける',
        name: '名前', description: '説明', optional: '任意', tags: 'タグ', commaSep: 'カンマ区切り',
        tagsHint: 'ねこ, かわいい, 動物', share: '図案ライブラリで公開する（表示の前に審査があります）',
        saving: '保存中…', signedInAs: u => `${u} でログイン中`,
        errName: '図案に名前を付けてください。', errSession: 'ログインの期限が切れました。もう一度ログインしてください。', errFailed: '保存できませんでした。少ししてからもう一度お試しください。',
    },
    buildMode: {
        aria: t => `${t} を並べる`, close: '閉じる（Esc）', closeAria: '並べるモードを閉じる',
        placed: (a, b, p) => `${b} 個中 ${a} 個 完了（${p}%）`, reset: 'リセット', resetTitle: '進み具合をすべて消す',
        confirm: 'この図案の進み具合をすべて消しますか？', board: 'プレート', boardN: l => `プレート ${l}`,
        prev: '前へ（←）', next: '次へ（→）', left: n => `残り ${n} 個`, done: '完了',
        rowRuns: 'この列のビーズ（順番どおり）', coloursHere: 'ここで使う色', skip: '空ける',
        markColour: 'この色を並べ終えた', unmarkColour: 'この色のチェックを外す',
        rowDone: 'この列は完了', boardDone: 'このプレートは完了', unmarkRow: '列のチェックを外す', unmarkBoard: 'プレートのチェックを外す',
        hint: 'ビーズをタップすると並べ終えた印が付きます。色を選ぶと、その色のビーズだけが表示されます。',
    },
    footer: {
        privacy: 'プライバシー', terms: '利用規約', dmca: 'DMCA', creditBefore: 'ビーズの色データ：',
        creditAfter: '（MIT）。DMC の糸番号は当サイト独自の対応表によるものです。Perler、Hama、Artkal、Nabbi、MARD、DMC、Miyuki、Toho は各社の商標です。当サイトはこれらの会社と提携していません。',
    },
}

const frN = num('fr')
const fr: BenchText = {
    lang: 'fr',
    signIn: 'Se connecter',
    beads: 'Perles', width: 'Largeur', beadCount: n => `${n} ${s(n, 'perle', 'perles')}`, oneBoard: '1 plaque',
    colours: 'Couleurs', upTo: n => `jusqu’à ${n}`,
    dither: 'Mélanger les couleurs (tramage)', removeBg: 'Retirer le fond', more: 'Plus d’options',
    special: 'Autoriser les perles transparentes, pailletées et fluo', onlyMine: n => `Seulement mes couleurs (${n})`,
    pickMine: 'Choisir mes couleurs', editMine: 'Modifier mes couleurs',
    brightness: 'Luminosité', contrast: 'Contraste', saturation: 'Saturation', resetImage: 'Réinitialiser l’image',
    editTools: 'Outils de retouche', tool: 'Outil',
    tools: {
        select: {label: 'Sélection', title: 'Sélectionner une couleur (V)'},
        brush: {label: 'Pinceau', title: 'Pinceau (B). Alt-clic prélève une couleur.'},
        eraser: {label: 'Gomme', title: 'Gomme (E)'},
        fill: {label: 'Remplissage', title: 'Remplir une zone continue (F)'},
    },
    brushColour: n => `Couleur du pinceau : ${n}`, chooseBrush: 'Choisir la couleur du pinceau', colour: 'Couleur',
    undo: 'Annuler (Ctrl+Z)', redo: 'Rétablir (Ctrl+Maj+Z)', paintWith: n => `Peindre avec ${n}`,
    dropTitle: 'Déposez une image ici',
    dropText: 'Ou cliquez pour en choisir une, ou collez-la depuis le presse-papiers. JPG, PNG ou WebP. Votre image reste dans votre navigateur.',
    chooseImage: 'Choisir une image', chooseImageAria: 'Choisir une image',
    notImage: 'Ce fichier n’est pas une image. Utilisez un JPG, PNG ou WebP.', unreadable: 'Impossible de lire cette image. Essayez un autre fichier.',
    cell: (r, c) => `Rang ${r}, colonne ${c}`, empty: 'vide',
    zoom: 'Zoom', zoomOut: 'Dézoomer (−)', zoomIn: 'Zoomer (+)', fit: 'Ajuster à l’écran (0)',
    view: 'Affichage', showBeads: 'Afficher les perles', showFlat: 'Afficher les aplats', anotherImage: 'Utiliser une autre image',
    split: n => `Les modèles sont découpés en plaques de ${n} × ${n} picots.`,
    pdf: 'Télécharger le modèle PDF', save: 'Enregistrer', saveTitle: 'Enregistrer dans votre compte', build: 'Monter', buildTitle: 'Cocher les perles au fur et à mesure',
    png: 'PNG', pngTitle: 'Fiche du modèle avec la liste des couleurs', noBoard: 'Sans plaque', noBoardTitle: 'Les perles seules, fond transparent',
    untitled: 'Modèle de perles', canvasAria: (w, h) => `Modèle de perles, ${w} sur ${h} perles`,
    list: {
        toBuy: 'Perles à acheter', total: (b, c) => `${frN(b)} ${s(b, 'perle', 'perles')}, ${c} ${s(c, 'couleur', 'couleurs')}`,
        aria: b => `Couleurs ${b} de ce modèle`, addImage: 'Ajoutez une image pour voir ce qu’il vous faut.',
        swap: c => `Remplacer ${c}`, remove: n => `Retirer ${n}`, removeAll: n => `Retirer les ${n}`,
        pickInstead: b => `Choisissez la couleur ${b} à utiliser à la place.`, use: n => `Utiliser ${n}`,
    },
    size: {
        dims: (w, h) => `${w} × ${h} perles`, boards: n => `${n} ${s(n, 'plaque', 'plaques')}`,
        beads: n => `${frN(n)} ${s(n, 'perle', 'perles')}`, about: (w, h) => `environ ${w} × ${h} cm`,
    },
    inventory: {
        title: b => `Mes couleurs ${b}`, picked: (a, b) => `${a} sur ${b} choisies. Les modèles peuvent alors n’utiliser que celles-ci.`,
        close: 'Fermer', selectAll: 'Tout sélectionner', clear: 'Effacer', done: 'Terminé',
    },
    pick: {custom: 'Personnalisée', none: 'Aucune', noBeads: 'Pas de perles', aria: l => `Couleur : ${l}`},
    saveDialog: {
        title: 'Enregistrer le modèle',
        signIn: 'Connectez-vous pour garder vos modèles dans votre compte, les ouvrir sur n’importe quel appareil et les partager dans la bibliothèque.',
        keptHere: 'Votre travail reste dans ce navigateur pendant la connexion.', google: 'Se connecter avec Google',
        status: {
            draft: 'Enregistré dans vos modèles. Vous seul pouvez le voir.',
            pending: 'Enregistré et envoyé pour relecture. Il apparaîtra dans la bibliothèque une fois validé.',
            public: 'Enregistré et publié dans la bibliothèque.',
        },
        saved: 'Enregistré.', myPatterns: 'Mes modèles', keepEditing: 'Continuer',
        name: 'Nom', description: 'Description', optional: 'facultatif', tags: 'Mots-clés', commaSep: 'séparés par des virgules',
        tagsHint: 'chat, mignon, animal', share: 'Partager dans la bibliothèque de modèles (relu avant d’apparaître)',
        saving: 'Enregistrement…', signedInAs: u => `Connecté en tant que ${u}`,
        errName: 'Donnez un nom au modèle.', errSession: 'Votre session a expiré. Reconnectez-vous.', errFailed: 'L’enregistrement a échoué. Réessayez dans un instant.',
    },
    buildMode: {
        aria: t => `Monter ${t}`, close: 'Fermer (Échap)', closeAria: 'Fermer le mode montage',
        placed: (a, b, p) => `${a} sur ${b} posées, ${p} %`, reset: 'Réinitialiser', resetTitle: 'Effacer toute la progression',
        confirm: 'Effacer toute la progression de ce modèle ?', board: 'Plaque', boardN: l => `Plaque ${l}`,
        prev: 'Précédent (←)', next: 'Suivant (→)', left: n => `${n} restantes`, done: 'fini',
        rowRuns: 'Perles de ce rang, dans l’ordre', coloursHere: 'Couleurs ici', skip: 'vide',
        markColour: 'Marquer cette couleur comme posée', unmarkColour: 'Décocher cette couleur',
        rowDone: 'Rang terminé', boardDone: 'Plaque terminée', unmarkRow: 'Décocher le rang', unmarkBoard: 'Décocher la plaque',
        hint: 'Touchez une perle pour la marquer comme posée. Choisissez une couleur pour ne voir que ses perles.',
    },
    footer: {
        privacy: 'Confidentialité', terms: 'Conditions', dmca: 'DMCA', creditBefore: 'Couleurs des perles :',
        creditAfter: '(MIT). Numéros de fils DMC issus de notre propre table de correspondance. Perler, Hama, Artkal, Nabbi, MARD, DMC, Miyuki et Toho sont des marques de leurs propriétaires ; ce site n’y est pas affilié.',
    },
}

const esN = num('es')
const es: BenchText = {
    lang: 'es',
    signIn: 'Iniciar sesión',
    beads: 'Cuentas', width: 'Ancho', beadCount: n => `${n} ${s(n, 'cuenta', 'cuentas')}`, oneBoard: '1 placa',
    colours: 'Colores', upTo: n => `hasta ${n}`,
    dither: 'Mezclar colores (tramado)', removeBg: 'Quitar el fondo', more: 'Más opciones',
    special: 'Permitir cuentas transparentes, con purpurina y neón', onlyMine: n => `Solo mis colores (${n})`,
    pickMine: 'Elegir mis colores', editMine: 'Editar mis colores',
    brightness: 'Brillo', contrast: 'Contraste', saturation: 'Saturación', resetImage: 'Restablecer imagen',
    editTools: 'Herramientas de edición', tool: 'Herramienta',
    tools: {
        select: {label: 'Seleccionar', title: 'Seleccionar un color (V)'},
        brush: {label: 'Pincel', title: 'Pincel (B). Alt-clic toma un color.'},
        eraser: {label: 'Borrador', title: 'Borrador (E)'},
        fill: {label: 'Rellenar', title: 'Rellenar una zona continua (F)'},
    },
    brushColour: n => `Color del pincel: ${n}`, chooseBrush: 'Elegir el color del pincel', colour: 'Color',
    undo: 'Deshacer (Ctrl+Z)', redo: 'Rehacer (Ctrl+Mayús+Z)', paintWith: n => `Pintar con ${n}`,
    dropTitle: 'Suelta una imagen aquí',
    dropText: 'O haz clic para elegir una, o pégala desde el portapapeles. JPG, PNG o WebP. Tu imagen se queda en tu navegador.',
    chooseImage: 'Elegir imagen', chooseImageAria: 'Elegir una imagen',
    notImage: 'Ese archivo no es una imagen. Usa un JPG, PNG o WebP.', unreadable: 'No se pudo leer esta imagen. Prueba con otro archivo.',
    cell: (r, c) => `Fila ${r}, columna ${c}`, empty: 'vacía',
    zoom: 'Zoom', zoomOut: 'Alejar (−)', zoomIn: 'Acercar (+)', fit: 'Ajustar a la vista (0)',
    view: 'Vista', showBeads: 'Ver cuentas', showFlat: 'Ver colores planos', anotherImage: 'Usar otra imagen',
    split: n => `Las plantillas se dividen en placas de ${n} × ${n} pinchos.`,
    pdf: 'Descargar plantilla en PDF', save: 'Guardar', saveTitle: 'Guardar en tu cuenta', build: 'Montar', buildTitle: 'Marca las cuentas a medida que las colocas',
    png: 'PNG', pngTitle: 'Hoja de la plantilla con la lista de colores', noBoard: 'Sin placa', noBoardTitle: 'Solo las cuentas, fondo transparente',
    untitled: 'Plantilla de hama beads', canvasAria: (w, h) => `Plantilla de cuentas, ${w} por ${h} cuentas`,
    list: {
        toBuy: 'Cuentas que comprar', total: (b, c) => `${esN(b)} ${s(b, 'cuenta', 'cuentas')}, ${c} ${s(c, 'color', 'colores')}`,
        aria: b => `Colores ${b} de esta plantilla`, addImage: 'Añade una imagen para ver lo que necesitas.',
        swap: c => `Cambiar ${c}`, remove: n => `Quitar ${n}`, removeAll: n => `Quitar las ${n}`,
        pickInstead: b => `Elige el color ${b} que quieres usar en su lugar.`, use: n => `Usar ${n}`,
    },
    size: {
        dims: (w, h) => `${w} × ${h} cuentas`, boards: n => `${n} ${s(n, 'placa', 'placas')}`,
        beads: n => `${esN(n)} ${s(n, 'cuenta', 'cuentas')}`, about: (w, h) => `unos ${w} × ${h} cm`,
    },
    inventory: {
        title: b => `Mis colores ${b}`, picked: (a, b) => `${a} de ${b} elegidos. Las plantillas pueden usar solo estos.`,
        close: 'Cerrar', selectAll: 'Seleccionar todo', clear: 'Vaciar', done: 'Listo',
    },
    pick: {custom: 'Personalizado', none: 'Ninguno', noBeads: 'Sin cuentas', aria: l => `Color: ${l}`},
    saveDialog: {
        title: 'Guardar plantilla',
        signIn: 'Inicia sesión para guardar tus plantillas en tu cuenta, abrirlas en cualquier dispositivo y compartirlas en la biblioteca.',
        keptHere: 'Tu trabajo se queda en este navegador mientras inicias sesión.', google: 'Iniciar sesión con Google',
        status: {
            draft: 'Guardada en tus plantillas. Solo tú puedes verla.',
            pending: 'Guardada y enviada a revisión. Aparecerá en la biblioteca cuando se apruebe.',
            public: 'Guardada y publicada en la biblioteca.',
        },
        saved: 'Guardada.', myPatterns: 'Mis plantillas', keepEditing: 'Seguir editando',
        name: 'Nombre', description: 'Descripción', optional: 'opcional', tags: 'Etiquetas', commaSep: 'separadas por comas',
        tagsHint: 'gato, bonito, animal', share: 'Compartir en la biblioteca de plantillas (se revisa antes de publicarse)',
        saving: 'Guardando…', signedInAs: u => `Sesión iniciada como ${u}`,
        errName: 'Ponle un nombre a la plantilla.', errSession: 'Tu sesión ha caducado. Vuelve a iniciar sesión.', errFailed: 'No se pudo guardar. Inténtalo de nuevo en un momento.',
    },
    buildMode: {
        aria: t => `Montar ${t}`, close: 'Cerrar (Esc)', closeAria: 'Cerrar el modo montaje',
        placed: (a, b, p) => `${a} de ${b} colocadas, ${p} %`, reset: 'Reiniciar', resetTitle: 'Borrar todo el progreso',
        confirm: '¿Borrar todo el progreso de esta plantilla?', board: 'Placa', boardN: l => `Placa ${l}`,
        prev: 'Anterior (←)', next: 'Siguiente (→)', left: n => `faltan ${n}`, done: 'hecho',
        rowRuns: 'Cuentas de esta fila, en orden', coloursHere: 'Colores aquí', skip: 'hueco',
        markColour: 'Marcar este color como colocado', unmarkColour: 'Desmarcar este color',
        rowDone: 'Fila hecha', boardDone: 'Placa hecha', unmarkRow: 'Desmarcar fila', unmarkBoard: 'Desmarcar placa',
        hint: 'Toca una cuenta para marcarla como colocada. Elige un color para ver solo sus cuentas.',
    },
    footer: {
        privacy: 'Privacidad', terms: 'Condiciones', dmca: 'DMCA', creditBefore: 'Colores de las cuentas de',
        creditAfter: '(MIT). Números de hilo DMC de nuestra propia tabla de referencia. Perler, Hama, Artkal, Nabbi, MARD, DMC, Miyuki y Toho son marcas de sus propietarios; este sitio no está afiliado a ellos.',
    },
}

const ptN = num('pt-BR')
const pt: BenchText = {
    lang: 'pt-BR',
    signIn: 'Entrar',
    beads: 'Contas', width: 'Largura', beadCount: n => `${n} ${s(n, 'conta', 'contas')}`, oneBoard: '1 placa',
    colours: 'Cores', upTo: n => `até ${n}`,
    dither: 'Misturar cores (pontilhado)', removeBg: 'Remover fundo', more: 'Mais opções',
    special: 'Permitir contas transparentes, com glitter e neon', onlyMine: n => `Só as cores que tenho (${n})`,
    pickMine: 'Escolher minhas cores', editMine: 'Editar minhas cores',
    brightness: 'Brilho', contrast: 'Contraste', saturation: 'Saturação', resetImage: 'Restaurar imagem',
    editTools: 'Ferramentas de edição', tool: 'Ferramenta',
    tools: {
        select: {label: 'Selecionar', title: 'Selecionar uma cor (V)'},
        brush: {label: 'Pincel', title: 'Pincel (B). Alt-clique pega uma cor.'},
        eraser: {label: 'Borracha', title: 'Borracha (E)'},
        fill: {label: 'Preencher', title: 'Preencher uma área contínua (F)'},
    },
    brushColour: n => `Cor do pincel: ${n}`, chooseBrush: 'Escolher a cor do pincel', colour: 'Cor',
    undo: 'Desfazer (Ctrl+Z)', redo: 'Refazer (Ctrl+Shift+Z)', paintWith: n => `Pintar com ${n}`,
    dropTitle: 'Solte uma imagem aqui',
    dropText: 'Ou clique para escolher uma, ou cole da área de transferência. JPG, PNG ou WebP. Sua imagem fica no seu navegador.',
    chooseImage: 'Escolher imagem', chooseImageAria: 'Escolher uma imagem',
    notImage: 'Esse arquivo não é uma imagem. Use JPG, PNG ou WebP.', unreadable: 'Não foi possível ler esta imagem. Tente outro arquivo.',
    cell: (r, c) => `Linha ${r}, coluna ${c}`, empty: 'vazia',
    zoom: 'Zoom', zoomOut: 'Diminuir zoom (−)', zoomIn: 'Aumentar zoom (+)', fit: 'Ajustar à tela (0)',
    view: 'Visualização', showBeads: 'Mostrar contas', showFlat: 'Mostrar cores chapadas', anotherImage: 'Usar outra imagem',
    split: n => `Os moldes são divididos em placas de ${n} × ${n} pinos.`,
    pdf: 'Baixar molde em PDF', save: 'Salvar', saveTitle: 'Salvar na sua conta', build: 'Montar', buildTitle: 'Marque as contas conforme você coloca',
    png: 'PNG', pngTitle: 'Folha do molde com a lista de cores', noBoard: 'Sem placa', noBoardTitle: 'Só as contas, fundo transparente',
    untitled: 'Molde de hama beads', canvasAria: (w, h) => `Molde de contas, ${w} por ${h} contas`,
    list: {
        toBuy: 'Contas para comprar', total: (b, c) => `${ptN(b)} ${s(b, 'conta', 'contas')}, ${c} ${s(c, 'cor', 'cores')}`,
        aria: b => `Cores ${b} neste molde`, addImage: 'Adicione uma imagem para ver do que você precisa.',
        swap: c => `Trocar ${c}`, remove: n => `Remover ${n}`, removeAll: n => `Remover todas as ${n}`,
        pickInstead: b => `Escolha a cor ${b} para usar no lugar.`, use: n => `Usar ${n}`,
    },
    size: {
        dims: (w, h) => `${w} × ${h} contas`, boards: n => `${n} ${s(n, 'placa', 'placas')}`,
        beads: n => `${ptN(n)} ${s(n, 'conta', 'contas')}`, about: (w, h) => `cerca de ${w} × ${h} cm`,
    },
    inventory: {
        title: b => `Minhas cores ${b}`, picked: (a, b) => `${a} de ${b} escolhidas. Os moldes podem usar só estas.`,
        close: 'Fechar', selectAll: 'Selecionar tudo', clear: 'Limpar', done: 'Pronto',
    },
    pick: {custom: 'Personalizada', none: 'Nenhuma', noBeads: 'Sem contas', aria: l => `Cor: ${l}`},
    saveDialog: {
        title: 'Salvar molde',
        signIn: 'Entre para guardar seus moldes na sua conta, abri-los em qualquer aparelho e compartilhá-los na biblioteca.',
        keptHere: 'Seu trabalho fica guardado neste navegador enquanto você entra.', google: 'Entrar com o Google',
        status: {
            draft: 'Salvo nos seus moldes. Só você pode ver.',
            pending: 'Salvo e enviado para revisão. Aparece na biblioteca depois de aprovado.',
            public: 'Salvo e publicado na biblioteca.',
        },
        saved: 'Salvo.', myPatterns: 'Meus moldes', keepEditing: 'Continuar editando',
        name: 'Nome', description: 'Descrição', optional: 'opcional', tags: 'Tags', commaSep: 'separadas por vírgula',
        tagsHint: 'gato, fofo, animal', share: 'Compartilhar na biblioteca de moldes (revisado antes de aparecer)',
        saving: 'Salvando…', signedInAs: u => `Conectado como ${u}`,
        errName: 'Dê um nome ao molde.', errSession: 'Sua sessão expirou. Entre de novo.', errFailed: 'Não foi possível salvar. Tente de novo em instantes.',
    },
    buildMode: {
        aria: t => `Montar ${t}`, close: 'Fechar (Esc)', closeAria: 'Fechar o modo de montagem',
        placed: (a, b, p) => `${a} de ${b} colocadas, ${p}%`, reset: 'Reiniciar', resetTitle: 'Apagar todo o progresso',
        confirm: 'Apagar todo o progresso deste molde?', board: 'Placa', boardN: l => `Placa ${l}`,
        prev: 'Anterior (←)', next: 'Próxima (→)', left: n => `faltam ${n}`, done: 'feito',
        rowRuns: 'Contas desta linha, em ordem', coloursHere: 'Cores aqui', skip: 'vazio',
        markColour: 'Marcar esta cor como colocada', unmarkColour: 'Desmarcar esta cor',
        rowDone: 'Linha feita', boardDone: 'Placa feita', unmarkRow: 'Desmarcar linha', unmarkBoard: 'Desmarcar placa',
        hint: 'Toque numa conta para marcá-la como colocada. Escolha uma cor para ver só as contas dela.',
    },
    footer: {
        privacy: 'Privacidade', terms: 'Termos', dmca: 'DMCA', creditBefore: 'Cores das contas de',
        creditAfter: '(MIT). Números de linha DMC da nossa própria tabela de referência. Perler, Hama, Artkal, Nabbi, MARD, DMC, Miyuki e Toho são marcas de seus donos; este site não tem vínculo com eles.',
    },
}

const nlN = num('nl')
const nl: BenchText = {
    lang: 'nl',
    signIn: 'Inloggen',
    beads: 'Kralen', width: 'Breedte', beadCount: n => `${n} ${s(n, 'kraal', 'kralen')}`, oneBoard: '1 bord',
    colours: 'Kleuren', upTo: n => `tot ${n}`,
    dither: 'Kleuren mengen (dithering)', removeBg: 'Achtergrond weghalen', more: 'Meer opties',
    special: 'Transparante, glitter- en neonkralen toestaan', onlyMine: n => `Alleen mijn kleuren (${n})`,
    pickMine: 'Mijn kleuren kiezen', editMine: 'Mijn kleuren aanpassen',
    brightness: 'Helderheid', contrast: 'Contrast', saturation: 'Verzadiging', resetImage: 'Afbeelding herstellen',
    editTools: 'Bewerken', tool: 'Gereedschap',
    tools: {
        select: {label: 'Selecteren', title: 'Een kleur selecteren (V)'},
        brush: {label: 'Penseel', title: 'Penseel (B). Alt-klik pakt een kleur.'},
        eraser: {label: 'Gum', title: 'Gum (E)'},
        fill: {label: 'Vullen', title: 'Een aaneengesloten vlak vullen (F)'},
    },
    brushColour: n => `Penseelkleur: ${n}`, chooseBrush: 'Penseelkleur kiezen', colour: 'Kleur',
    undo: 'Ongedaan maken (Ctrl+Z)', redo: 'Opnieuw (Ctrl+Shift+Z)', paintWith: n => `Schilderen met ${n}`,
    dropTitle: 'Zet hier een afbeelding neer',
    dropText: 'Of klik om er een te kiezen, of plak vanaf het klembord. JPG, PNG of WebP. Je afbeelding blijft in je browser.',
    chooseImage: 'Afbeelding kiezen', chooseImageAria: 'Een afbeelding kiezen',
    notImage: 'Dat bestand is geen afbeelding. Gebruik een JPG, PNG of WebP.', unreadable: 'Deze afbeelding kon niet worden gelezen. Probeer een ander bestand.',
    cell: (r, c) => `Rij ${r}, kolom ${c}`, empty: 'leeg',
    zoom: 'Zoom', zoomOut: 'Uitzoomen (−)', zoomIn: 'Inzoomen (+)', fit: 'Passend maken (0)',
    view: 'Weergave', showBeads: 'Kralen tonen', showFlat: 'Vlakke kleuren tonen', anotherImage: 'Andere afbeelding gebruiken',
    split: n => `Patronen worden verdeeld over borden van ${n} × ${n} pinnen.`,
    pdf: 'PDF-patroon downloaden', save: 'Opslaan', saveTitle: 'Opslaan in je account', build: 'Leggen', buildTitle: 'Vink kralen af terwijl je ze legt',
    png: 'PNG', pngTitle: 'Patroonblad met kleurenlijst', noBoard: 'Zonder bord', noBoardTitle: 'Alleen de kralen, transparante achtergrond',
    untitled: 'Strijkkralenpatroon', canvasAria: (w, h) => `Strijkkralenpatroon, ${w} bij ${h} kralen`,
    list: {
        toBuy: 'Kralen om te kopen', total: (b, c) => `${nlN(b)} ${s(b, 'kraal', 'kralen')}, ${c} ${s(c, 'kleur', 'kleuren')}`,
        aria: b => `${b}-kleuren in dit patroon`, addImage: 'Voeg een afbeelding toe om te zien wat je nodig hebt.',
        swap: c => `${c} vervangen`, remove: n => `${n} weghalen`, removeAll: n => `Alle ${n} weghalen`,
        pickInstead: b => `Kies de ${b}-kleur die je in plaats daarvan wilt.`, use: n => `${n} gebruiken`,
    },
    size: {
        dims: (w, h) => `${w} × ${h} kralen`, boards: n => `${n} ${s(n, 'bord', 'borden')}`,
        beads: n => `${nlN(n)} ${s(n, 'kraal', 'kralen')}`, about: (w, h) => `ongeveer ${w} × ${h} cm`,
    },
    inventory: {
        title: b => `Mijn ${b}-kleuren`, picked: (a, b) => `${a} van ${b} gekozen. Patronen kunnen dan alleen deze gebruiken.`,
        close: 'Sluiten', selectAll: 'Alles selecteren', clear: 'Wissen', done: 'Klaar',
    },
    pick: {custom: 'Eigen', none: 'Geen', noBeads: 'Geen kralen', aria: l => `Kleur: ${l}`},
    saveDialog: {
        title: 'Patroon opslaan',
        signIn: 'Log in om je patronen in je account te bewaren, ze op elk apparaat te openen en ze in de bibliotheek te delen.',
        keptHere: 'Je werk blijft in deze browser terwijl je inlogt.', google: 'Inloggen met Google',
        status: {
            draft: 'Opgeslagen bij je patronen. Alleen jij kunt het zien.',
            pending: 'Opgeslagen en ter controle verstuurd. Na goedkeuring staat het in de bibliotheek.',
            public: 'Opgeslagen en gepubliceerd in de bibliotheek.',
        },
        saved: 'Opgeslagen.', myPatterns: 'Mijn patronen', keepEditing: 'Verder bewerken',
        name: 'Naam', description: 'Beschrijving', optional: 'optioneel', tags: 'Tags', commaSep: 'gescheiden door komma’s',
        tagsHint: 'kat, schattig, dier', share: 'Delen in de patroonbibliotheek (wordt eerst gecontroleerd)',
        saving: 'Opslaan…', signedInAs: u => `Ingelogd als ${u}`,
        errName: 'Geef het patroon een naam.', errSession: 'Je sessie is verlopen. Log opnieuw in.', errFailed: 'Opslaan mislukt. Probeer het zo nog eens.',
    },
    buildMode: {
        aria: t => `${t} leggen`, close: 'Sluiten (Esc)', closeAria: 'Legmodus sluiten',
        placed: (a, b, p) => `${a} van ${b} gelegd, ${p}%`, reset: 'Opnieuw', resetTitle: 'Alle voortgang wissen',
        confirm: 'Alle voortgang van dit patroon wissen?', board: 'Bord', boardN: l => `Bord ${l}`,
        prev: 'Vorige (←)', next: 'Volgende (→)', left: n => `nog ${n}`, done: 'klaar',
        rowRuns: 'Kralen in deze rij, op volgorde', coloursHere: 'Kleuren hier', skip: 'leeg',
        markColour: 'Deze kleur als gelegd markeren', unmarkColour: 'Markering van deze kleur weghalen',
        rowDone: 'Rij klaar', boardDone: 'Bord klaar', unmarkRow: 'Rij terugzetten', unmarkBoard: 'Bord terugzetten',
        hint: 'Tik op een kraal om hem als gelegd te markeren. Kies een kleur om alleen die kralen te zien.',
    },
    footer: {
        privacy: 'Privacy', terms: 'Voorwaarden', dmca: 'DMCA', creditBefore: 'Kraalkleuren van',
        creditAfter: '(MIT). DMC-garennummers uit onze eigen tabel. Perler, Hama, Artkal, Nabbi, MARD, DMC, Miyuki en Toho zijn merken van hun eigenaars; deze site is niet aan hen verbonden.',
    },
}

const plN = num('pl')
const kor = (n: number) => pl3(n, 'koralik', 'koraliki', 'koralików')
const plk = (n: number) => pl3(n, 'płytka', 'płytki', 'płytek')
const plc = (n: number) => pl3(n, 'kolor', 'kolory', 'kolorów')
const pl: BenchText = {
    lang: 'pl',
    signIn: 'Zaloguj się',
    beads: 'Koraliki', width: 'Szerokość', beadCount: n => `${n} ${kor(n)}`, oneBoard: '1 płytka',
    colours: 'Kolory', upTo: n => `do ${n}`,
    dither: 'Mieszaj kolory (dithering)', removeBg: 'Usuń tło', more: 'Więcej opcji',
    special: 'Dopuść koraliki przezroczyste, brokatowe i neonowe', onlyMine: n => `Tylko moje kolory (${n})`,
    pickMine: 'Wybierz moje kolory', editMine: 'Edytuj moje kolory',
    brightness: 'Jasność', contrast: 'Kontrast', saturation: 'Nasycenie', resetImage: 'Przywróć obraz',
    editTools: 'Narzędzia edycji', tool: 'Narzędzie',
    tools: {
        select: {label: 'Zaznacz', title: 'Zaznacz kolor (V)'},
        brush: {label: 'Pędzel', title: 'Pędzel (B). Alt i kliknięcie pobiera kolor.'},
        eraser: {label: 'Gumka', title: 'Gumka (E)'},
        fill: {label: 'Wypełnij', title: 'Wypełnij spójny obszar (F)'},
    },
    brushColour: n => `Kolor pędzla: ${n}`, chooseBrush: 'Wybierz kolor pędzla', colour: 'Kolor',
    undo: 'Cofnij (Ctrl+Z)', redo: 'Ponów (Ctrl+Shift+Z)', paintWith: n => `Maluj kolorem ${n}`,
    dropTitle: 'Upuść tu obrazek',
    dropText: 'Albo kliknij, żeby go wybrać, albo wklej ze schowka. JPG, PNG lub WebP. Obrazek zostaje w Twojej przeglądarce.',
    chooseImage: 'Wybierz obrazek', chooseImageAria: 'Wybierz obrazek',
    notImage: 'Ten plik nie jest obrazkiem. Użyj JPG, PNG lub WebP.', unreadable: 'Nie udało się odczytać obrazka. Spróbuj innego pliku.',
    cell: (r, c) => `Rząd ${r}, kolumna ${c}`, empty: 'puste',
    zoom: 'Powiększenie', zoomOut: 'Pomniejsz (−)', zoomIn: 'Powiększ (+)', fit: 'Dopasuj do widoku (0)',
    view: 'Widok', showBeads: 'Pokaż koraliki', showFlat: 'Pokaż płaskie kolory', anotherImage: 'Użyj innego obrazka',
    split: n => `Wzory są dzielone na płytki ${n} × ${n} bolców.`,
    pdf: 'Pobierz wzór PDF', save: 'Zapisz', saveTitle: 'Zapisz na swoim koncie', build: 'Układaj', buildTitle: 'Odhaczaj koraliki podczas układania',
    png: 'PNG', pngTitle: 'Arkusz wzoru z listą kolorów', noBoard: 'Bez płytki', noBoardTitle: 'Same koraliki, przezroczyste tło',
    untitled: 'Wzór z koralików', canvasAria: (w, h) => `Wzór z koralików, ${w} na ${h} koralików`,
    list: {
        toBuy: 'Koraliki do kupienia', total: (b, c) => `${plN(b)} ${kor(b)}, ${c} ${plc(c)}`,
        aria: b => `Kolory ${b} w tym wzorze`, addImage: 'Dodaj obrazek, żeby zobaczyć, czego potrzebujesz.',
        swap: c => `Zamień ${c}`, remove: n => `Usuń ${n}`, removeAll: n => `Usuń wszystkie ${n}`,
        pickInstead: b => `Wybierz kolor ${b}, którego użyć zamiast tego.`, use: n => `Użyj ${n}`,
    },
    size: {
        dims: (w, h) => `${w} × ${h} koralików`, boards: n => `${n} ${plk(n)}`,
        beads: n => `${plN(n)} ${kor(n)}`, about: (w, h) => `ok. ${w} × ${h} cm`,
    },
    inventory: {
        title: b => `Moje kolory ${b}`, picked: (a, b) => `Wybrano ${a} z ${b}. Wzory mogą wtedy używać tylko tych.`,
        close: 'Zamknij', selectAll: 'Zaznacz wszystkie', clear: 'Wyczyść', done: 'Gotowe',
    },
    pick: {custom: 'Własny', none: 'Brak', noBeads: 'Bez koralików', aria: l => `Kolor: ${l}`},
    saveDialog: {
        title: 'Zapisz wzór',
        signIn: 'Zaloguj się, żeby trzymać wzory na swoim koncie, otwierać je na każdym urządzeniu i udostępniać w bibliotece.',
        keptHere: 'Twoja praca zostaje w tej przeglądarce podczas logowania.', google: 'Zaloguj się przez Google',
        status: {
            draft: 'Zapisano w Twoich wzorach. Widzisz go tylko Ty.',
            pending: 'Zapisano i wysłano do sprawdzenia. Pojawi się w bibliotece po zatwierdzeniu.',
            public: 'Zapisano i opublikowano w bibliotece.',
        },
        saved: 'Zapisano.', myPatterns: 'Moje wzory', keepEditing: 'Edytuj dalej',
        name: 'Nazwa', description: 'Opis', optional: 'opcjonalnie', tags: 'Tagi', commaSep: 'oddzielone przecinkami',
        tagsHint: 'kot, słodki, zwierzę', share: 'Udostępnij w bibliotece wzorów (sprawdzane przed publikacją)',
        saving: 'Zapisywanie…', signedInAs: u => `Zalogowano jako ${u}`,
        errName: 'Nadaj wzorowi nazwę.', errSession: 'Sesja wygasła. Zaloguj się ponownie.', errFailed: 'Nie udało się zapisać. Spróbuj za chwilę.',
    },
    buildMode: {
        aria: t => `Układanie: ${t}`, close: 'Zamknij (Esc)', closeAria: 'Zamknij tryb układania',
        placed: (a, b, p) => `Ułożono ${a} z ${b}, ${p}%`, reset: 'Wyzeruj', resetTitle: 'Wyczyść cały postęp',
        confirm: 'Wyczyścić cały postęp tego wzoru?', board: 'Płytka', boardN: l => `Płytka ${l}`,
        prev: 'Poprzednia (←)', next: 'Następna (→)', left: n => `zostało ${n}`, done: 'gotowe',
        rowRuns: 'Koraliki w tym rzędzie, po kolei', coloursHere: 'Kolory tutaj', skip: 'puste',
        markColour: 'Oznacz ten kolor jako ułożony', unmarkColour: 'Odznacz ten kolor',
        rowDone: 'Rząd gotowy', boardDone: 'Płytka gotowa', unmarkRow: 'Odznacz rząd', unmarkBoard: 'Odznacz płytkę',
        hint: 'Stuknij koralik, żeby oznaczyć go jako ułożony. Wybierz kolor, żeby widzieć tylko jego koraliki.',
    },
    footer: {
        privacy: 'Prywatność', terms: 'Regulamin', dmca: 'DMCA', creditBefore: 'Kolory koralików z',
        creditAfter: '(MIT). Numery muliny DMC z naszej własnej tabeli. Perler, Hama, Artkal, Nabbi, MARD, DMC, Miyuki i Toho są znakami towarowymi ich właścicieli; ta strona nie jest z nimi powiązana.',
    },
}

const svN = num('sv')
const sv: BenchText = {
    lang: 'sv',
    signIn: 'Logga in',
    beads: 'Pärlor', width: 'Bredd', beadCount: n => `${n} ${s(n, 'pärla', 'pärlor')}`, oneBoard: '1 platta',
    colours: 'Färger', upTo: n => `upp till ${n}`,
    dither: 'Blanda färger (dithering)', removeBg: 'Ta bort bakgrunden', more: 'Fler alternativ',
    special: 'Tillåt genomskinliga, glitter- och neonpärlor', onlyMine: n => `Bara mina färger (${n})`,
    pickMine: 'Välj mina färger', editMine: 'Ändra mina färger',
    brightness: 'Ljusstyrka', contrast: 'Kontrast', saturation: 'Mättnad', resetImage: 'Återställ bilden',
    editTools: 'Redigera', tool: 'Verktyg',
    tools: {
        select: {label: 'Välj', title: 'Välj en färg (V)'},
        brush: {label: 'Pensel', title: 'Pensel (B). Alt-klick hämtar en färg.'},
        eraser: {label: 'Suddgummi', title: 'Suddgummi (E)'},
        fill: {label: 'Fyll', title: 'Fyll ett sammanhängande område (F)'},
    },
    brushColour: n => `Penselfärg: ${n}`, chooseBrush: 'Välj penselfärg', colour: 'Färg',
    undo: 'Ångra (Ctrl+Z)', redo: 'Gör om (Ctrl+Shift+Z)', paintWith: n => `Måla med ${n}`,
    dropTitle: 'Släpp en bild här',
    dropText: 'Eller klicka för att välja en, eller klistra in från urklipp. JPG, PNG eller WebP. Bilden stannar i din webbläsare.',
    chooseImage: 'Välj bild', chooseImageAria: 'Välj en bild',
    notImage: 'Filen är ingen bild. Använd JPG, PNG eller WebP.', unreadable: 'Bilden gick inte att läsa. Prova en annan fil.',
    cell: (r, c) => `Rad ${r}, kolumn ${c}`, empty: 'tom',
    zoom: 'Zoom', zoomOut: 'Zooma ut (−)', zoomIn: 'Zooma in (+)', fit: 'Anpassa till vyn (0)',
    view: 'Visning', showBeads: 'Visa pärlor', showFlat: 'Visa platta färger', anotherImage: 'Använd en annan bild',
    split: n => `Mönstren delas upp på plattor med ${n} × ${n} piggar.`,
    pdf: 'Ladda ner mönster som PDF', save: 'Spara', saveTitle: 'Spara på ditt konto', build: 'Lägg', buildTitle: 'Bocka av pärlorna medan du lägger dem',
    png: 'PNG', pngTitle: 'Mönsterblad med färglista', noBoard: 'Utan platta', noBoardTitle: 'Bara pärlorna, genomskinlig bakgrund',
    untitled: 'Pärlplattemönster', canvasAria: (w, h) => `Pärlplattemönster, ${w} gånger ${h} pärlor`,
    list: {
        toBuy: 'Pärlor att köpa', total: (b, c) => `${svN(b)} ${s(b, 'pärla', 'pärlor')}, ${c} ${s(c, 'färg', 'färger')}`,
        aria: b => `${b}-färger i det här mönstret`, addImage: 'Lägg till en bild så ser du vad du behöver.',
        swap: c => `Byt ${c}`, remove: n => `Ta bort ${n}`, removeAll: n => `Ta bort alla ${n}`,
        pickInstead: b => `Välj den ${b}-färg du vill använda i stället.`, use: n => `Använd ${n}`,
    },
    size: {
        dims: (w, h) => `${w} × ${h} pärlor`, boards: n => `${n} ${s(n, 'platta', 'plattor')}`,
        beads: n => `${svN(n)} ${s(n, 'pärla', 'pärlor')}`, about: (w, h) => `ungefär ${w} × ${h} cm`,
    },
    inventory: {
        title: b => `Mina ${b}-färger`, picked: (a, b) => `${a} av ${b} valda. Mönster kan då bara använda dessa.`,
        close: 'Stäng', selectAll: 'Välj alla', clear: 'Rensa', done: 'Klar',
    },
    pick: {custom: 'Egen', none: 'Ingen', noBeads: 'Inga pärlor', aria: l => `Färg: ${l}`},
    saveDialog: {
        title: 'Spara mönster',
        signIn: 'Logga in för att spara dina mönster på ditt konto, öppna dem på vilken enhet som helst och dela dem i biblioteket.',
        keptHere: 'Ditt arbete finns kvar i den här webbläsaren medan du loggar in.', google: 'Logga in med Google',
        status: {
            draft: 'Sparat bland dina mönster. Bara du kan se det.',
            pending: 'Sparat och skickat för granskning. Det visas i biblioteket när det har godkänts.',
            public: 'Sparat och publicerat i biblioteket.',
        },
        saved: 'Sparat.', myPatterns: 'Mina mönster', keepEditing: 'Fortsätt redigera',
        name: 'Namn', description: 'Beskrivning', optional: 'valfritt', tags: 'Taggar', commaSep: 'separerade med komma',
        tagsHint: 'katt, söt, djur', share: 'Dela i mönsterbiblioteket (granskas innan det visas)',
        saving: 'Sparar…', signedInAs: u => `Inloggad som ${u}`,
        errName: 'Ge mönstret ett namn.', errSession: 'Din session har gått ut. Logga in igen.', errFailed: 'Det gick inte att spara. Försök igen om en stund.',
    },
    buildMode: {
        aria: t => `Lägg ${t}`, close: 'Stäng (Esc)', closeAria: 'Stäng läggläget',
        placed: (a, b, p) => `${a} av ${b} lagda, ${p} %`, reset: 'Nollställ', resetTitle: 'Rensa alla framsteg',
        confirm: 'Rensa alla framsteg för det här mönstret?', board: 'Platta', boardN: l => `Platta ${l}`,
        prev: 'Föregående (←)', next: 'Nästa (→)', left: n => `${n} kvar`, done: 'klar',
        rowRuns: 'Pärlor i den här raden, i ordning', coloursHere: 'Färger här', skip: 'tom',
        markColour: 'Markera färgen som lagd', unmarkColour: 'Avmarkera färgen',
        rowDone: 'Raden klar', boardDone: 'Plattan klar', unmarkRow: 'Avmarkera raden', unmarkBoard: 'Avmarkera plattan',
        hint: 'Tryck på en pärla för att markera den som lagd. Välj en färg för att bara se dess pärlor.',
    },
    footer: {
        privacy: 'Integritet', terms: 'Villkor', dmca: 'DMCA', creditBefore: 'Pärlfärger från',
        creditAfter: '(MIT). DMC-garnnummer från vår egen referenstabell. Perler, Hama, Artkal, Nabbi, MARD, DMC, Miyuki och Toho är varumärken som tillhör sina ägare; sajten har ingen koppling till dem.',
    },
}

const daN = num('da')
const da: BenchText = {
    lang: 'da',
    signIn: 'Log ind',
    beads: 'Perler', width: 'Bredde', beadCount: n => `${n} ${s(n, 'perle', 'perler')}`, oneBoard: '1 plade',
    colours: 'Farver', upTo: n => `op til ${n}`,
    dither: 'Bland farver (dithering)', removeBg: 'Fjern baggrund', more: 'Flere muligheder',
    special: 'Tillad gennemsigtige, glimmer- og neonperler', onlyMine: n => `Kun mine farver (${n})`,
    pickMine: 'Vælg mine farver', editMine: 'Ret mine farver',
    brightness: 'Lysstyrke', contrast: 'Kontrast', saturation: 'Mætning', resetImage: 'Nulstil billedet',
    editTools: 'Redigering', tool: 'Værktøj',
    tools: {
        select: {label: 'Vælg', title: 'Vælg en farve (V)'},
        brush: {label: 'Pensel', title: 'Pensel (B). Alt-klik henter en farve.'},
        eraser: {label: 'Viskelæder', title: 'Viskelæder (E)'},
        fill: {label: 'Udfyld', title: 'Udfyld et sammenhængende område (F)'},
    },
    brushColour: n => `Penselfarve: ${n}`, chooseBrush: 'Vælg penselfarve', colour: 'Farve',
    undo: 'Fortryd (Ctrl+Z)', redo: 'Gentag (Ctrl+Shift+Z)', paintWith: n => `Mal med ${n}`,
    dropTitle: 'Slip et billede her',
    dropText: 'Eller klik for at vælge et, eller indsæt fra udklipsholderen. JPG, PNG eller WebP. Billedet bliver i din browser.',
    chooseImage: 'Vælg billede', chooseImageAria: 'Vælg et billede',
    notImage: 'Filen er ikke et billede. Brug JPG, PNG eller WebP.', unreadable: 'Billedet kunne ikke læses. Prøv en anden fil.',
    cell: (r, c) => `Række ${r}, kolonne ${c}`, empty: 'tom',
    zoom: 'Zoom', zoomOut: 'Zoom ud (−)', zoomIn: 'Zoom ind (+)', fit: 'Tilpas visningen (0)',
    view: 'Visning', showBeads: 'Vis perler', showFlat: 'Vis flade farver', anotherImage: 'Brug et andet billede',
    split: n => `Mønstrene deles op på plader med ${n} × ${n} pinde.`,
    pdf: 'Hent mønster som PDF', save: 'Gem', saveTitle: 'Gem på din konto', build: 'Læg', buildTitle: 'Sæt flueben ved perlerne, mens du lægger dem',
    png: 'PNG', pngTitle: 'Mønsterark med farveliste', noBoard: 'Uden plade', noBoardTitle: 'Kun perlerne, gennemsigtig baggrund',
    untitled: 'Perlemønster', canvasAria: (w, h) => `Perlemønster, ${w} gange ${h} perler`,
    list: {
        toBuy: 'Perler at købe', total: (b, c) => `${daN(b)} ${s(b, 'perle', 'perler')}, ${c} ${s(c, 'farve', 'farver')}`,
        aria: b => `${b}-farver i dette mønster`, addImage: 'Tilføj et billede for at se, hvad du skal bruge.',
        swap: c => `Byt ${c}`, remove: n => `Fjern ${n}`, removeAll: n => `Fjern alle ${n}`,
        pickInstead: b => `Vælg den ${b}-farve, du vil bruge i stedet.`, use: n => `Brug ${n}`,
    },
    size: {
        dims: (w, h) => `${w} × ${h} perler`, boards: n => `${n} ${s(n, 'plade', 'plader')}`,
        beads: n => `${daN(n)} ${s(n, 'perle', 'perler')}`, about: (w, h) => `ca. ${w} × ${h} cm`,
    },
    inventory: {
        title: b => `Mine ${b}-farver`, picked: (a, b) => `${a} af ${b} valgt. Mønstre kan så kun bruge disse.`,
        close: 'Luk', selectAll: 'Vælg alle', clear: 'Ryd', done: 'Færdig',
    },
    pick: {custom: 'Egen', none: 'Ingen', noBeads: 'Ingen perler', aria: l => `Farve: ${l}`},
    saveDialog: {
        title: 'Gem mønster',
        signIn: 'Log ind for at gemme dine mønstre på din konto, åbne dem på alle enheder og dele dem i biblioteket.',
        keptHere: 'Dit arbejde bliver i denne browser, mens du logger ind.', google: 'Log ind med Google',
        status: {
            draft: 'Gemt i dine mønstre. Kun du kan se det.',
            pending: 'Gemt og sendt til gennemsyn. Det vises i biblioteket, når det er godkendt.',
            public: 'Gemt og udgivet i biblioteket.',
        },
        saved: 'Gemt.', myPatterns: 'Mine mønstre', keepEditing: 'Fortsæt redigering',
        name: 'Navn', description: 'Beskrivelse', optional: 'valgfrit', tags: 'Tags', commaSep: 'adskilt med komma',
        tagsHint: 'kat, sød, dyr', share: 'Del i mønsterbiblioteket (gennemses før det vises)',
        saving: 'Gemmer…', signedInAs: u => `Logget ind som ${u}`,
        errName: 'Giv mønstret et navn.', errSession: 'Din session er udløbet. Log ind igen.', errFailed: 'Det lykkedes ikke at gemme. Prøv igen om lidt.',
    },
    buildMode: {
        aria: t => `Læg ${t}`, close: 'Luk (Esc)', closeAria: 'Luk lægge-tilstand',
        placed: (a, b, p) => `${a} af ${b} lagt, ${p} %`, reset: 'Nulstil', resetTitle: 'Ryd alle fremskridt',
        confirm: 'Rydde alle fremskridt for dette mønster?', board: 'Plade', boardN: l => `Plade ${l}`,
        prev: 'Forrige (←)', next: 'Næste (→)', left: n => `${n} tilbage`, done: 'færdig',
        rowRuns: 'Perler i denne række, i rækkefølge', coloursHere: 'Farver her', skip: 'tom',
        markColour: 'Markér farven som lagt', unmarkColour: 'Fjern markering af farven',
        rowDone: 'Række færdig', boardDone: 'Plade færdig', unmarkRow: 'Fjern markering af række', unmarkBoard: 'Fjern markering af plade',
        hint: 'Tryk på en perle for at markere den som lagt. Vælg en farve for kun at se dens perler.',
    },
    footer: {
        privacy: 'Privatliv', terms: 'Vilkår', dmca: 'DMCA', creditBefore: 'Perlefarver fra',
        creditAfter: '(MIT). DMC-garnnumre fra vores egen referencetabel. Perler, Hama, Artkal, Nabbi, MARD, DMC, Miyuki og Toho er varemærker tilhørende deres ejere; siden har ingen forbindelse til dem.',
    },
}

const noN = num('nb')
const no: BenchText = {
    lang: 'nb',
    signIn: 'Logg inn',
    beads: 'Perler', width: 'Bredde', beadCount: n => `${n} ${s(n, 'perle', 'perler')}`, oneBoard: '1 brett',
    colours: 'Farger', upTo: n => `opptil ${n}`,
    dither: 'Bland farger (dithering)', removeBg: 'Fjern bakgrunn', more: 'Flere valg',
    special: 'Tillat gjennomsiktige, glitter- og neonperler', onlyMine: n => `Bare mine farger (${n})`,
    pickMine: 'Velg mine farger', editMine: 'Endre mine farger',
    brightness: 'Lysstyrke', contrast: 'Kontrast', saturation: 'Metning', resetImage: 'Tilbakestill bildet',
    editTools: 'Redigering', tool: 'Verktøy',
    tools: {
        select: {label: 'Velg', title: 'Velg en farge (V)'},
        brush: {label: 'Pensel', title: 'Pensel (B). Alt-klikk henter en farge.'},
        eraser: {label: 'Viskelær', title: 'Viskelær (E)'},
        fill: {label: 'Fyll', title: 'Fyll et sammenhengende område (F)'},
    },
    brushColour: n => `Penselfarge: ${n}`, chooseBrush: 'Velg penselfarge', colour: 'Farge',
    undo: 'Angre (Ctrl+Z)', redo: 'Gjør om (Ctrl+Shift+Z)', paintWith: n => `Mal med ${n}`,
    dropTitle: 'Slipp et bilde her',
    dropText: 'Eller klikk for å velge et, eller lim inn fra utklippstavlen. JPG, PNG eller WebP. Bildet blir værende i nettleseren din.',
    chooseImage: 'Velg bilde', chooseImageAria: 'Velg et bilde',
    notImage: 'Filen er ikke et bilde. Bruk JPG, PNG eller WebP.', unreadable: 'Bildet kunne ikke leses. Prøv en annen fil.',
    cell: (r, c) => `Rad ${r}, kolonne ${c}`, empty: 'tom',
    zoom: 'Zoom', zoomOut: 'Zoom ut (−)', zoomIn: 'Zoom inn (+)', fit: 'Tilpass visningen (0)',
    view: 'Visning', showBeads: 'Vis perler', showFlat: 'Vis flate farger', anotherImage: 'Bruk et annet bilde',
    split: n => `Mønstrene deles opp på brett med ${n} × ${n} pinner.`,
    pdf: 'Last ned mønster som PDF', save: 'Lagre', saveTitle: 'Lagre på kontoen din', build: 'Legg', buildTitle: 'Kryss av perlene mens du legger dem',
    png: 'PNG', pngTitle: 'Mønsterark med fargeliste', noBoard: 'Uten brett', noBoardTitle: 'Bare perlene, gjennomsiktig bakgrunn',
    untitled: 'Perlemønster', canvasAria: (w, h) => `Perlemønster, ${w} ganger ${h} perler`,
    list: {
        toBuy: 'Perler å kjøpe', total: (b, c) => `${noN(b)} ${s(b, 'perle', 'perler')}, ${c} ${s(c, 'farge', 'farger')}`,
        aria: b => `${b}-farger i dette mønsteret`, addImage: 'Legg til et bilde for å se hva du trenger.',
        swap: c => `Bytt ${c}`, remove: n => `Fjern ${n}`, removeAll: n => `Fjern alle ${n}`,
        pickInstead: b => `Velg ${b}-fargen du vil bruke i stedet.`, use: n => `Bruk ${n}`,
    },
    size: {
        dims: (w, h) => `${w} × ${h} perler`, boards: n => `${n} brett`,
        beads: n => `${noN(n)} ${s(n, 'perle', 'perler')}`, about: (w, h) => `ca. ${w} × ${h} cm`,
    },
    inventory: {
        title: b => `Mine ${b}-farger`, picked: (a, b) => `${a} av ${b} valgt. Mønstre kan da bare bruke disse.`,
        close: 'Lukk', selectAll: 'Velg alle', clear: 'Tøm', done: 'Ferdig',
    },
    pick: {custom: 'Egen', none: 'Ingen', noBeads: 'Ingen perler', aria: l => `Farge: ${l}`},
    saveDialog: {
        title: 'Lagre mønster',
        signIn: 'Logg inn for å lagre mønstrene på kontoen din, åpne dem på alle enheter og dele dem i biblioteket.',
        keptHere: 'Arbeidet ditt blir værende i denne nettleseren mens du logger inn.', google: 'Logg inn med Google',
        status: {
            draft: 'Lagret i mønstrene dine. Bare du kan se det.',
            pending: 'Lagret og sendt til gjennomgang. Det vises i biblioteket når det er godkjent.',
            public: 'Lagret og publisert i biblioteket.',
        },
        saved: 'Lagret.', myPatterns: 'Mine mønstre', keepEditing: 'Fortsett å redigere',
        name: 'Navn', description: 'Beskrivelse', optional: 'valgfritt', tags: 'Stikkord', commaSep: 'skilt med komma',
        tagsHint: 'katt, søt, dyr', share: 'Del i mønsterbiblioteket (gjennomgås før det vises)',
        saving: 'Lagrer…', signedInAs: u => `Logget inn som ${u}`,
        errName: 'Gi mønsteret et navn.', errSession: 'Økten din er utløpt. Logg inn igjen.', errFailed: 'Kunne ikke lagre. Prøv igjen om litt.',
    },
    buildMode: {
        aria: t => `Legg ${t}`, close: 'Lukk (Esc)', closeAria: 'Lukk leggemodus',
        placed: (a, b, p) => `${a} av ${b} lagt, ${p} %`, reset: 'Nullstill', resetTitle: 'Slett all fremdrift',
        confirm: 'Slette all fremdrift for dette mønsteret?', board: 'Brett', boardN: l => `Brett ${l}`,
        prev: 'Forrige (←)', next: 'Neste (→)', left: n => `${n} igjen`, done: 'ferdig',
        rowRuns: 'Perler i denne raden, i rekkefølge', coloursHere: 'Farger her', skip: 'tom',
        markColour: 'Merk fargen som lagt', unmarkColour: 'Fjern merking av fargen',
        rowDone: 'Raden ferdig', boardDone: 'Brettet ferdig', unmarkRow: 'Fjern merking av rad', unmarkBoard: 'Fjern merking av brett',
        hint: 'Trykk på en perle for å merke den som lagt. Velg en farge for å se bare perlene i den fargen.',
    },
    footer: {
        privacy: 'Personvern', terms: 'Vilkår', dmca: 'DMCA', creditBefore: 'Perlefarger fra',
        creditAfter: '(MIT). DMC-garnnumre fra vår egen referansetabell. Perler, Hama, Artkal, Nabbi, MARD, DMC, Miyuki og Toho er varemerker som tilhører sine eiere; nettstedet har ingen tilknytning til dem.',
    },
}

const itN = num('it')
const it: BenchText = {
    lang: 'it',
    signIn: 'Accedi',
    beads: 'Perline', width: 'Larghezza', beadCount: n => `${n} ${s(n, 'perlina', 'perline')}`, oneBoard: '1 basetta',
    colours: 'Colori', upTo: n => `fino a ${n}`,
    dither: 'Mescola i colori (dithering)', removeBg: 'Rimuovi lo sfondo', more: 'Altre opzioni',
    special: 'Consenti perline trasparenti, glitter e neon', onlyMine: n => `Solo i miei colori (${n})`,
    pickMine: 'Scegli i miei colori', editMine: 'Modifica i miei colori',
    brightness: 'Luminosità', contrast: 'Contrasto', saturation: 'Saturazione', resetImage: 'Ripristina immagine',
    editTools: 'Strumenti di modifica', tool: 'Strumento',
    tools: {
        select: {label: 'Seleziona', title: 'Seleziona un colore (V)'},
        brush: {label: 'Pennello', title: 'Pennello (B). Alt-clic preleva un colore.'},
        eraser: {label: 'Gomma', title: 'Gomma (E)'},
        fill: {label: 'Riempi', title: 'Riempi un’area continua (F)'},
    },
    brushColour: n => `Colore del pennello: ${n}`, chooseBrush: 'Scegli il colore del pennello', colour: 'Colore',
    undo: 'Annulla (Ctrl+Z)', redo: 'Ripeti (Ctrl+Maiusc+Z)', paintWith: n => `Dipingi con ${n}`,
    dropTitle: 'Trascina qui un’immagine',
    dropText: 'Oppure clicca per sceglierne una, o incollala dagli appunti. JPG, PNG o WebP. L’immagine resta nel tuo browser.',
    chooseImage: 'Scegli immagine', chooseImageAria: 'Scegli un’immagine',
    notImage: 'Questo file non è un’immagine. Usa un JPG, PNG o WebP.', unreadable: 'Impossibile leggere l’immagine. Prova un altro file.',
    cell: (r, c) => `Riga ${r}, colonna ${c}`, empty: 'vuota',
    zoom: 'Zoom', zoomOut: 'Riduci (−)', zoomIn: 'Ingrandisci (+)', fit: 'Adatta alla vista (0)',
    view: 'Vista', showBeads: 'Mostra perline', showFlat: 'Mostra colori piatti', anotherImage: 'Usa un’altra immagine',
    split: n => `Gli schemi sono divisi in basette da ${n} × ${n} pioli.`,
    pdf: 'Scarica lo schema PDF', save: 'Salva', saveTitle: 'Salva nel tuo account', build: 'Componi', buildTitle: 'Spunta le perline mentre le metti',
    png: 'PNG', pngTitle: 'Foglio dello schema con l’elenco dei colori', noBoard: 'Senza base', noBoardTitle: 'Solo le perline, sfondo trasparente',
    untitled: 'Schema di perline', canvasAria: (w, h) => `Schema di perline, ${w} per ${h} perline`,
    list: {
        toBuy: 'Perline da comprare', total: (b, c) => `${itN(b)} ${s(b, 'perlina', 'perline')}, ${c} ${s(c, 'colore', 'colori')}`,
        aria: b => `Colori ${b} in questo schema`, addImage: 'Aggiungi un’immagine per vedere cosa ti serve.',
        swap: c => `Sostituisci ${c}`, remove: n => `Rimuovi ${n}`, removeAll: n => `Rimuovi tutte le ${n}`,
        pickInstead: b => `Scegli il colore ${b} da usare al suo posto.`, use: n => `Usa ${n}`,
    },
    size: {
        dims: (w, h) => `${w} × ${h} perline`, boards: n => `${n} ${s(n, 'basetta', 'basette')}`,
        beads: n => `${itN(n)} ${s(n, 'perlina', 'perline')}`, about: (w, h) => `circa ${w} × ${h} cm`,
    },
    inventory: {
        title: b => `I miei colori ${b}`, picked: (a, b) => `${a} di ${b} scelti. Gli schemi potranno usare solo questi.`,
        close: 'Chiudi', selectAll: 'Seleziona tutti', clear: 'Svuota', done: 'Fatto',
    },
    pick: {custom: 'Personalizzato', none: 'Nessuno', noBeads: 'Nessuna perlina', aria: l => `Colore: ${l}`},
    saveDialog: {
        title: 'Salva schema',
        signIn: 'Accedi per tenere i tuoi schemi nel tuo account, aprirli su qualsiasi dispositivo e condividerli nella libreria.',
        keptHere: 'Il tuo lavoro resta in questo browser mentre accedi.', google: 'Accedi con Google',
        status: {
            draft: 'Salvato tra i tuoi schemi. Solo tu puoi vederlo.',
            pending: 'Salvato e inviato in revisione. Comparirà nella libreria dopo l’approvazione.',
            public: 'Salvato e pubblicato nella libreria.',
        },
        saved: 'Salvato.', myPatterns: 'I miei schemi', keepEditing: 'Continua a modificare',
        name: 'Nome', description: 'Descrizione', optional: 'facoltativa', tags: 'Tag', commaSep: 'separati da virgole',
        tagsHint: 'gatto, carino, animale', share: 'Condividi nella libreria degli schemi (revisionato prima della pubblicazione)',
        saving: 'Salvataggio…', signedInAs: u => `Accesso eseguito come ${u}`,
        errName: 'Dai un nome allo schema.', errSession: 'La sessione è scaduta. Accedi di nuovo.', errFailed: 'Salvataggio non riuscito. Riprova tra poco.',
    },
    buildMode: {
        aria: t => `Componi ${t}`, close: 'Chiudi (Esc)', closeAria: 'Chiudi la modalità composizione',
        placed: (a, b, p) => `${a} di ${b} messe, ${p}%`, reset: 'Azzera', resetTitle: 'Cancella tutti i progressi',
        confirm: 'Cancellare tutti i progressi di questo schema?', board: 'Basetta', boardN: l => `Basetta ${l}`,
        prev: 'Precedente (←)', next: 'Successiva (→)', left: n => `ne mancano ${n}`, done: 'fatto',
        rowRuns: 'Perline di questa riga, in ordine', coloursHere: 'Colori qui', skip: 'vuoto',
        markColour: 'Segna questo colore come messo', unmarkColour: 'Togli il segno a questo colore',
        rowDone: 'Riga finita', boardDone: 'Basetta finita', unmarkRow: 'Togli il segno alla riga', unmarkBoard: 'Togli il segno alla basetta',
        hint: 'Tocca una perlina per segnarla come messa. Scegli un colore per vedere solo le sue perline.',
    },
    footer: {
        privacy: 'Privacy', terms: 'Termini', dmca: 'DMCA', creditBefore: 'Colori delle perline da',
        creditAfter: '(MIT). Numeri dei fili DMC dalla nostra tabella di riferimento. Perler, Hama, Artkal, Nabbi, MARD, DMC, Miyuki e Toho sono marchi dei rispettivi proprietari; questo sito non è affiliato con loro.',
    },
}

export const BENCH: Record<'en' | Locale, BenchText> = {en, de, ja, pt, fr, es, nl, pl, sv, da, no, it}
