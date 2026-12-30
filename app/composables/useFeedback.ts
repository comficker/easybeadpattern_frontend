import {FEEDBACK_TEXT} from '~/helper/feedback-text'
import {isLocale} from '~/helper/i18n/locales'

// The one feedback form (FeedbackDialog in app.vue). `from` says what opened
// it and is empty while it is closed.
export function useFeedback() {
    const route = useRoute()
    const from = useState<'' | 'footer' | 'build'>('feedback-from', () => '')
    const locale = computed(() => {
        const seg = route.path.split('/')[1]
        return isLocale(seg) ? seg : 'en' as const
    })
    return {from, locale, text: computed(() => FEEDBACK_TEXT[locale.value])}
}
