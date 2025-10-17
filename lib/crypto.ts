import crypto from 'crypto'

const KEY_B64 = process.env.TOKEN_ENC_KEY_BASE64 || ''

export function encryptToBytes(plaintext: string): Buffer {
  const key = Buffer.from(KEY_B64, 'base64')
  if (key.length !== 32) throw new Error('TOKEN_ENC_KEY_BASE64 doit être 32 octets (base64)')
  const iv = crypto.randomBytes(12)
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv)
  const enc = Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()])
  const tag = cipher.getAuthTag()
  return Buffer.concat([iv, tag, enc])
}

export function decryptFromBytes(data: Buffer): string {
  const key = Buffer.from(KEY_B64, 'base64')
  if (key.length !== 32) throw new Error('TOKEN_ENC_KEY_BASE64 doit être 32 octets (base64)')
  const iv = data.subarray(0, 12)
  const tag = data.subarray(12, 28)
  const enc = data.subarray(28)
  const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv)
  decipher.setAuthTag(tag)
  const dec = Buffer.concat([decipher.update(enc), decipher.final()])
  return dec.toString('utf8')
}


