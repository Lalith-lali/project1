export const WA_NUMBER = '918187098693'
export const PHONE = '+91 8187098693'
export const EMAIL = 'tayyabaelectronics1987@gmail.com'
export const INSTAGRAM = 'https://instagram.com/TAYYABA_LED_TV'
export const ADDRESS = ['D.No. 14/1/181, Shop No. 1', 'Beside Annam Party Office', 'Annam Vari Street, Trunk Road', 'Nellore - 524001, Andhra Pradesh, India']
export const waLink = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`
export const enquireProduct = (name) => waLink(`Hello Tayyaba Electronics, I would like to enquire about: ${name}. Please share wholesale details.`)
