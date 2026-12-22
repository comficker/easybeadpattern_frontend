// The cookie banner and footer link in every language the site ships.
import type {Locale} from './i18n/locales'

export interface ConsentText { title: string; body: string; privacy: string; accept: string; reject: string; settings: string }

export const CONSENT_TEXT: Record<Locale | 'en', ConsentText> = {
    en: {title: 'Cookies', body: 'We use Google Analytics cookies to see which tools people use. No analytics cookie is set until you accept.', privacy: 'Privacy policy', accept: 'Accept', reject: 'Reject', settings: 'Cookie settings'},
    de: {title: 'Cookies', body: 'Wir nutzen Cookies von Google Analytics, um zu sehen, welche Werkzeuge genutzt werden. Erst nach deiner Zustimmung wird etwas gesetzt.', privacy: 'Datenschutz', accept: 'Akzeptieren', reject: 'Ablehnen', settings: 'Cookie-Einstellungen'},
    ja: {title: 'Cookie', body: 'どのツールが使われているかを知るために Google アナリティクスの Cookie を使います。同意するまで何も保存しません。', privacy: 'プライバシーポリシー', accept: '同意する', reject: '拒否する', settings: 'Cookie の設定'},
    pt: {title: 'Cookies', body: 'Usamos cookies do Google Analytics para ver quais ferramentas são usadas. Nada é gravado até você aceitar.', privacy: 'Privacidade', accept: 'Aceitar', reject: 'Recusar', settings: 'Configurar cookies'},
    fr: {title: 'Cookies', body: 'Nous utilisons des cookies Google Analytics pour savoir quels outils sont utilisés. Rien n’est enregistré avant votre accord.', privacy: 'Confidentialité', accept: 'Accepter', reject: 'Refuser', settings: 'Paramètres des cookies'},
    es: {title: 'Cookies', body: 'Usamos cookies de Google Analytics para saber qué herramientas se usan. No se guarda nada hasta que aceptes.', privacy: 'Privacidad', accept: 'Aceptar', reject: 'Rechazar', settings: 'Configurar cookies'},
    nl: {title: 'Cookies', body: 'We gebruiken cookies van Google Analytics om te zien welke tools gebruikt worden. Er wordt niets opgeslagen tot je akkoord gaat.', privacy: 'Privacybeleid', accept: 'Accepteren', reject: 'Weigeren', settings: 'Cookie-instellingen'},
    pl: {title: 'Pliki cookie', body: 'Używamy plików cookie Google Analytics, by wiedzieć, z których narzędzi korzystasz. Nic nie zapisujemy, dopóki się nie zgodzisz.', privacy: 'Prywatność', accept: 'Akceptuję', reject: 'Odrzucam', settings: 'Ustawienia cookie'},
    sv: {title: 'Cookies', body: 'Vi använder cookies från Google Analytics för att se vilka verktyg som används. Inget sparas förrän du godkänner.', privacy: 'Integritet', accept: 'Godkänn', reject: 'Avböj', settings: 'Cookie-inställningar'},
    da: {title: 'Cookies', body: 'Vi bruger cookies fra Google Analytics til at se, hvilke værktøjer der bruges. Intet gemmes, før du accepterer.', privacy: 'Privatliv', accept: 'Accepter', reject: 'Afvis', settings: 'Cookie-indstillinger'},
    no: {title: 'Informasjonskapsler', body: 'Vi bruker informasjonskapsler fra Google Analytics for å se hvilke verktøy som brukes. Ingenting lagres før du godtar.', privacy: 'Personvern', accept: 'Godta', reject: 'Avvis', settings: 'Innstillinger for informasjonskapsler'},
    it: {title: 'Cookie', body: 'Usiamo i cookie di Google Analytics per capire quali strumenti vengono usati. Nulla viene salvato finché non accetti.', privacy: 'Privacy', accept: 'Accetta', reject: 'Rifiuta', settings: 'Impostazioni cookie'},
}
