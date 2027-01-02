export type AssetType = "VIDEO" | "AUDIO" | "IMAGE"

export type TrackType = "VIDEO" | "AUDIO" | "TEXT"

export interface Project {
  id: string
  name: string

  width: number
  height: number
  fps: number
  duration: number

  assets: MediaAsset[]
  tracks: Track[]
}

export interface MediaAsset {
  id: string
  name: string
  type: AssetType
  url: string
  duration?: number
}

export interface Track {
  id: string
  name: string
  type: TrackType

  clips: Clip[]
}

export interface Clip {
  id: string

  assetId?: string

  startTime: number
  duration: number
  sourceStart: number

  properties: ClipProperties
}

export interface ClipProperties {
  x: number
  y: number

  scale: number
  rotation: number
  opacity: number
  volume: number
}
