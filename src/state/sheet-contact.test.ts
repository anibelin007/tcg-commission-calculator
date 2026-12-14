import { describe, expect, it } from 'vitest'
import { initialSheetContact, isEmptySheetContact, isSheetContact } from './sheet-contact'

describe('sheet contact (D-028)', () => {
  it('starts empty', () => {
    expect(isEmptySheetContact(initialSheetContact())).toBe(true)
    expect(isEmptySheetContact({ name: ' ', phone: '', email: '' })).toBe(true)
    expect(isEmptySheetContact({ name: 'Socia Ejemplo', phone: '', email: '' })).toBe(false)
  })

  it('checks the stored shape', () => {
    expect(isSheetContact({ name: 'a', phone: 'b', email: 'c' })).toBe(true)
    expect(isSheetContact({ name: 'a', phone: 1, email: 'c' })).toBe(false)
    expect(isSheetContact(null)).toBe(false)
  })
})
