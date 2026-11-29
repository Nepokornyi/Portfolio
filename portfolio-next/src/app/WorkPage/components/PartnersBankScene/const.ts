import { LANDSCAPE_PAGE, PORTRAIT_PAGE } from '@/app/WorkPage/lib/scenePage'
import { formatCrowns } from '@/app/WorkPage/lib/format'
import { SceneLayout, SliderMark, StepId } from './types'

export const TICK_MS = 100
export const LOOP_TICKS = 116
export const HOLD_MS = 3000

export const STORY = {
    sliderGrabbed: 9,
    sliderReleased: 17,
    loanSubmitted: 26,
    personalTypingStarted: 29,
    personalSubmitted: 41,
    idUploadClicked: 51,
    idScanStarted: 55,
    idSubmitted: 72,
    incomeTypingStarted: 75,
    incomeSubmitted: 84,
    applicationSent: 94,
    approved: 108,
}

export const CURSOR_TRAVEL_TICKS = 8
export const PRESS_TICKS = 2
export const CHARS_PER_TICK = 4
export const SCAN_TICKS = 12

export const STEPS: { id: StepId; label: string; title: string }[] = [
    { id: 'loan', label: 'Loan', title: 'How much do you need?' },
    { id: 'personal', label: 'Details', title: 'Your details' },
    { id: 'identity', label: 'Identity', title: 'Verify your identity' },
    { id: 'income', label: 'Income', title: 'Your income' },
    { id: 'approval', label: 'Approval', title: 'Review and send' },
]

export const LOAN = {
    sliderMin: 2_000_000,
    sliderMax: 6_000_000,
    sliderStep: 50_000,
    startAmount: 3_000_000,
    amount: 4_500_000,
    years: 30,
    yearlyRate: 0.0479,
}

const getSliderPosition = (amount: number) =>
    (amount - LOAN.sliderMin) / (LOAN.sliderMax - LOAN.sliderMin)

export const SLIDER_START_POSITION = getSliderPosition(LOAN.startAmount)
export const SLIDER_END_POSITION = getSliderPosition(LOAN.amount)

export const SLIDER_MARKS: SliderMark[] = [
    { position: SLIDER_START_POSITION, cursorTarget: 'sliderStart' },
    { position: SLIDER_END_POSITION, cursorTarget: 'sliderEnd' },
]

export const APPLICANT_NAME = 'Jan Novák'
export const NET_INCOME = 85_000

export const PERSONAL_FIELDS = [
    { label: 'Full name', value: APPLICANT_NAME },
    { label: 'Date of birth', value: '14. 3. 1988' },
    { label: 'Address', value: 'Dlouhá 12, Praha' },
]

export const INCOME_FIELDS = [
    { label: 'Employer', value: 'ACME s.r.o.' },
    { label: 'Net monthly income', value: formatCrowns(NET_INCOME) },
]

export const ID_CHECKS = [
    'Photo is readable',
    'Name matches',
    'Document is valid',
]

export const LANDSCAPE_LAYOUT: SceneLayout = {
    page: LANDSCAPE_PAGE,
    body: 'flex-row scene-stacked:flex-col',
    main: 'flex-1 scene-stacked:flex-none scene-stacked:px-[calc((100%-40em)/2)]',
    step: 'flex-1 scene-stacked:flex-none scene-stacked:min-h-[18.9em]',
    summary:
        'w-[36%] px-[1em] scene-stacked:w-auto scene-stacked:flex-1 scene-stacked:justify-center scene-stacked:px-[calc((100%-40em)/2+1.2em)]',
    summaryRowList: 'flex-1 scene-stacked:contents',
    summaryRow: 'max-h-[4em] scene-roomy:flex-1',
    idleCursor: { x: 44, y: 78 },
    showPointer: true,
}

export const PORTRAIT_LAYOUT: SceneLayout = {
    page: PORTRAIT_PAGE,
    body: 'flex-col',
    main: 'flex-1 scene-tall:flex-none',
    step: 'flex-1 scene-tall:flex-none scene-tall:min-h-[19.6em]',
    summary: 'hidden flex-1 justify-center px-[1.2em] scene-tall:flex',
    summaryRowList: 'contents',
    summaryRow: 'max-h-[5em] flex-1',
    idleCursor: null,
    showPointer: false,
}
