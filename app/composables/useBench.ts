import {BENCH, BENCH_KEY} from '~/helper/i18n/bench'

// The workbench words for the page's language; English unless a translated
// page provided its own.
export const useBench = () => inject(BENCH_KEY, BENCH.en)
