import { Clip, Project } from "./types.ts"

export type EditorCommand =
  | {
      type: "ADD_CLIP"
      payload: {
        trackId: string
        clip: Clip
      }
    }
  | {
      type: "MOVE_CLIP"
      payload: {
        clipId: string
        startTime: number
      }
    }
  | {
      type: "TRIM_CLIP_LEFT"
      payload: {
        clipId: string
        trimBy: number
      }
    }
  | {
      type: "TRIM_CLIP_RIGHT"
      payload: {
        clipId: string
        trimBy: number
      }
    }
  | {
      type: "DELETE_CLIP"
      payload: {
        clipId: string
      }
    }

export function executeCommand(
  project: Project,
  command: EditorCommand
): Project {
  switch (command.type) {
    case "ADD_CLIP": {
      const { trackId, clip } = command.payload

      const track = project.tracks.find((track) => track.id === trackId)

      if (!track) {
        throw new Error("Track not found")
      }

      const clipExists = project.tracks.some((track) =>
        track.clips.some((existingClip) => existingClip.id === clip.id)
      )

      if (clipExists) {
        throw new Error("Clip already exists")
      }

      if (clip.assetId) {
        const assetExists = project.assets.some(
          (asset) => asset.id === clip.assetId
        )

        if (!assetExists) {
          throw new Error("Media asset not found")
        }
      }

      return {
        ...project,
        tracks: project.tracks.map((track) =>
          track.id === trackId
            ? {
                ...track,
                clips: [...track.clips, clip],
              }
            : track
        ),
      }
    }

    case "MOVE_CLIP": {
      const { clipId, startTime } = command.payload

      if (!Number.isFinite(startTime) || startTime < 0) {
        throw new Error("Invalid start time")
      }

      const clipExists = project.tracks.some((track) =>
        track.clips.some((clip) => clip.id === clipId)
      )

      if (!clipExists) {
        throw new Error("Clip not found")
      }

      return {
        ...project,
        tracks: project.tracks.map((track) => ({
          ...track,
          clips: track.clips.map((clip) =>
            clip.id === clipId ? { ...clip, startTime } : clip
          ),
        })),
      }
    }

    case "TRIM_CLIP_LEFT": {
      const { clipId, trimBy } = command.payload

      if (!Number.isFinite(trimBy) || trimBy <= 0) {
        throw new Error("Invalid trim amount")
      }

      const clipExists = project.tracks.some((track) =>
        track.clips.some((clip) => clip.id === clipId)
      )

      if (!clipExists) {
        throw new Error("Clip not found")
      }

      const targetClip = project.tracks
        .flatMap((track) => track.clips)
        .find((clip) => clip.id === clipId)

      if (!targetClip || trimBy >= targetClip.duration) {
        throw new Error("Trim amount exceeds clip duration")
      }

      return {
        ...project,
        tracks: project.tracks.map((track) => ({
          ...track,
          clips: track.clips.map((clip) =>
            clip.id === clipId
              ? {
                  ...clip,
                  startTime: clip.startTime + trimBy,
                  sourceStart: clip.sourceStart + trimBy,
                  duration: clip.duration - trimBy,
                }
              : clip
          ),
        })),
      }
    }

    case "TRIM_CLIP_RIGHT": {
      const { clipId, trimBy } = command.payload

      if (!Number.isFinite(trimBy) || trimBy <= 0) {
        throw new Error("Invalid trim amount")
      }

      const clipExists = project.tracks.some((track) =>
        track.clips.some((clip) => clip.id === clipId)
      )

      if (!clipExists) {
        throw new Error("Clip not found")
      }

      const targetClip = project.tracks
        .flatMap((track) => track.clips)
        .find((clip) => clip.id === clipId)

      if (!targetClip || trimBy >= targetClip.duration) {
        throw new Error("Trim amount exceeds clip duration")
      }

      return {
        ...project,
        tracks: project.tracks.map((track) => ({
          ...track,
          clips: track.clips.map((clip) =>
            clip.id === clipId
              ? {
                  ...clip,
                  duration: clip.duration - trimBy,
                }
              : clip
          ),
        })),
      }
    }

    case "DELETE_CLIP": {
      const { clipId } = command.payload

      const clipExists = project.tracks.some((track) =>
        track.clips.some((clip) => clip.id === clipId)
      )

      if (!clipExists) {
        throw new Error("Clip not found")
      }

      return {
        ...project,
        tracks: project.tracks.map((track) => ({
          ...track,
          clips: track.clips.filter((clip) => clip.id !== clipId),
        })),
      }
    }

    default: {
      const exhaustiveCheck: never = command
      return exhaustiveCheck
    }
  }
}
