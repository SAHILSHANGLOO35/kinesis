// @ts-ignore Bun provides this module and its types at runtime.
import { describe, expect, test } from "bun:test"

import type { Project, Clip } from "../src/types.ts"
import { EditorHistory } from "../src/history.ts"

const project: Project = {
  id: "project-1",
  name: "History Test",

  width: 1920,
  height: 1080,
  fps: 30,
  duration: 60,

  assets: [
    {
      id: "asset-1",
      name: "video.mp4",
      type: "VIDEO",
      url: "https://example.com/video.mp4",
      duration: 60,
    },
  ],

  tracks: [
    {
      id: "track-1",
      name: "Video Track 1",
      type: "VIDEO",
      clips: [],
    },
  ],
}

const clip: Clip = {
  id: "clip-1",
  assetId: "asset-1",
  startTime: 0,
  duration: 10,
  sourceStart: 0,
  properties: {
    x: 0,
    y: 0,
    scale: 1,
    rotation: 0,
    opacity: 1,
    volume: 1,
  },
}

describe("Kinesis Editor History", () => {
  test("should undo an operation", () => {
    const history = new EditorHistory(project)

    history.execute({
      type: "ADD_CLIP",
      payload: {
        trackId: "track-1",
        clip,
      },
    })

    expect(history.project.tracks[0]!.clips).toHaveLength(1)

    history.undo()

    expect(history.project.tracks[0]!.clips).toHaveLength(0)
  })

  test("should redo an undone operation", () => {
    const history = new EditorHistory(project)

    history.execute({
      type: "ADD_CLIP",
      payload: {
        trackId: "track-1",
        clip,
      },
    })

    history.undo()
    history.redo()

    expect(history.project.tracks[0]!.clips).toHaveLength(1)
  })

  test("should clear redo history after a new operation", () => {
    const history = new EditorHistory(project)

    history.execute({
      type: "ADD_CLIP",
      payload: {
        trackId: "track-1",
        clip,
      },
    })

    history.undo()

    expect(history.canRedo()).toBe(true)

    history.execute({
      type: "ADD_CLIP",
      payload: {
        trackId: "track-1",
        clip: {
          ...clip,
          id: "clip-2",
        },
      },
    })

    expect(history.canRedo()).toBe(false)
    expect(history.project.tracks[0]!.clips).toHaveLength(1)
    expect(history.project.tracks[0]!.clips[0]!.id).toBe("clip-2")
  })
})
