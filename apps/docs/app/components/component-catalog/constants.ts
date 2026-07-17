import type { AppLocale } from '@/lib/i18n'

type ComponentCatalogId = 'button' | 'text-field' | 'select' | 'dialog' | 'tabs' | 'collapsible'

type LocalizedText = Record<AppLocale, string>
type LocalizedList = Record<AppLocale, readonly string[]>

interface IComponentCatalogItem {
  id: ComponentCatalogId
  name: string
  category: LocalizedText
  description: LocalizedText
  features: LocalizedList
  href: string
  sourcePath: string
  searchTerms: LocalizedList
}

const COMPONENT_CATALOG: readonly IComponentCatalogItem[] = [
  {
    id: 'button',
    name: 'Button',
    category: { th: 'Action', en: 'Action' },
    description: {
      th: 'ปุ่มสำหรับ action ที่แยกความหมายออกจากระดับความเด่นได้ชัดเจน',
      en: 'A focused action contract with independent meaning and emphasis.',
    },
    features: {
      th: ['3 สี', '4 variants', '3 ขนาด', 'pending', 'disabled'],
      en: ['3 colors', '4 variants', '3 sizes', 'pending', 'disabled'],
    },
    href: '/docs/components/button',
    sourcePath: 'packages/ui/src/button',
    searchTerms: {
      th: ['ปุ่ม', 'action', 'submit', 'กำลังบันทึก', 'primary', 'danger'],
      en: ['action', 'submit', 'pending', 'loading', 'primary', 'danger'],
    },
  },
  {
    id: 'text-field',
    name: 'Text Field',
    category: { th: 'Form', en: 'Form' },
    description: {
      th: 'ช่องกรอกข้อความพร้อม label คำอธิบาย และ validation ที่ caller เป็นเจ้าของ',
      en: 'A labelled text input with explicit description and validation ownership.',
    },
    features: {
      th: ['controlled', 'default value', 'invalid', 'read-only', 'disabled'],
      en: ['controlled', 'default value', 'invalid', 'read-only', 'disabled'],
    },
    href: '/docs/components/text-field',
    sourcePath: 'packages/ui/src/text-field',
    searchTerms: {
      th: ['ช่องกรอก', 'ฟอร์ม', 'validation', 'error', 'readonly', 'required'],
      en: ['input', 'form', 'validation', 'error', 'readonly', 'required'],
    },
  },
  {
    id: 'select',
    name: 'Select',
    category: { th: 'Form', en: 'Form' },
    description: {
      th: 'ตัวเลือกแบบ string ที่รองรับคำอธิบาย keyboard และ typeahead',
      en: 'A string-option picker with descriptive choices and keyboard behavior.',
    },
    features: {
      th: ['value', 'open state', 'typeahead', 'disabled option', 'validation'],
      en: ['value', 'open state', 'typeahead', 'disabled options', 'validation'],
    },
    href: '/docs/components/select',
    sourcePath: 'packages/ui/src/select',
    searchTerms: {
      th: ['ตัวเลือก', 'combobox', 'picker', 'options', 'typeahead', 'ฟอร์ม'],
      en: ['combobox', 'picker', 'options', 'typeahead', 'form', 'readonly'],
    },
  },
  {
    id: 'dialog',
    name: 'Dialog',
    category: { th: 'Overlay', en: 'Overlay' },
    description: {
      th: 'modal ที่กำหนดขอบเขต focus และนโยบายการปิดได้ชัดเจน',
      en: 'A bounded modal contract with owned focus and dismissal policy.',
    },
    features: {
      th: ['trigger', 'title', 'body', 'footer', 'focus return'],
      en: ['trigger', 'title', 'body', 'footer', 'focus return'],
    },
    href: '/docs/components/dialog',
    sourcePath: 'packages/ui/src/dialog',
    searchTerms: {
      th: ['modal', 'overlay', 'focus', 'ปิด', 'escape', 'ยืนยัน'],
      en: ['modal', 'overlay', 'focus', 'dismiss', 'escape', 'confirmation'],
    },
  },
  {
    id: 'tabs',
    name: 'Tabs',
    category: { th: 'Navigation', en: 'Navigation' },
    description: {
      th: 'สลับมุมมองจากข้อมูลชุดเดียว พร้อม keyboard และ selection behavior ที่ครบถ้วน',
      en: 'A data-owned view switcher with complete keyboard and selection behavior.',
    },
    features: {
      th: ['controlled', 'default value', 'horizontal', 'vertical', 'disabled'],
      en: ['controlled', 'default value', 'horizontal', 'vertical', 'disabled'],
    },
    href: '/docs/components/tabs',
    sourcePath: 'packages/ui/src/tabs',
    searchTerms: {
      th: ['แท็บ', 'tablist', 'tabpanel', 'ตัวอย่าง', 'โค้ด', 'keyboard'],
      en: ['tablist', 'tabpanel', 'preview', 'code', 'keyboard', 'orientation'],
    },
  },
  {
    id: 'collapsible',
    name: 'Collapsible',
    category: { th: 'Disclosure', en: 'Disclosure' },
    description: {
      th: 'เปิดหรือซ่อนเนื้อหาเสริมได้ โดยรองรับทั้ง controlled state และ find-in-page',
      en: 'A compact disclosure contract for optional or progressively revealed content.',
    },
    features: {
      th: ['controlled', 'default open', 'disabled', 'discoverable'],
      en: ['controlled', 'default open', 'disabled', 'discoverable'],
    },
    href: '/docs/components/collapsible',
    sourcePath: 'packages/ui/src/collapsible',
    searchTerms: {
      th: ['เปิดปิด', 'disclosure', 'expand', 'collapse', 'details', 'panel'],
      en: ['disclosure', 'expand', 'collapse', 'details', 'panel', 'accordion'],
    },
  },
]

export type { ComponentCatalogId, IComponentCatalogItem }
export { COMPONENT_CATALOG }
