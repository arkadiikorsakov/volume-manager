export type VolumeType = 'block' | 'file'

export type VolumePayload = {
  name: string
  type: VolumeType
  sizeBytes: number
}
