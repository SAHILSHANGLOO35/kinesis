// @ts-ignore Bun provides this module and its types at runtime.
import { describe, expect, test } from "bun:test"

import type { Project, Clip } from "../src/types.ts"
import { executeCommand } from "../src/command.ts"

const sampleClip: Clip = {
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

const sampleProject: Project = {
  id: "project-1",
  name: "My First Kinesis Project",

  width: 1920,
  height: 1080,
  fps: 30,
  duration: 60,

  assets: [
    {
      id: "asset-1",
      name: "sample.mp4",
      type: "VIDEO",
      url: "https://example.com/sample.mp4",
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

describe("Kinesis Editor Command Engine", () => {
  test("should add a clip to a track", () => {
    const updatedProject = executeCommand(sampleProject, {
      type: "ADD_CLIP",
      payload: {
        trackId: "track-1",
        clip: sampleClip,
      },
    })

    expect(updatedProject.tracks[0]!.clips).toHaveLength(1)
    expect(updatedProject.tracks[0]!.clips[0]!.id).toBe("clip-1")
  })

  test("should move a clip on the timeline", () => {
    const projectWithClip = executeCommand(sampleProject, {
      type: "ADD_CLIP",
      payload: {
        trackId: "track-1",
        clip: sampleClip,
      },
    })

    const updatedProject = executeCommand(projectWithClip, {
      type: "MOVE_CLIP",
      payload: {
        clipId: "clip-1",
        startTime: 15,
      },
    })

    expect(updatedProject.tracks[0]!.clips[0]!.startTime).toBe(15)
  })

  test("should trim the left side of a clip", () => {
    const projectWithClip = executeCommand(sampleProject, {
      type: "ADD_CLIP",
      payload: {
        trackId: "track-1",
        clip: sampleClip,
      },
    })

    const updatedProject = executeCommand(projectWithClip, {
      type: "TRIM_CLIP_LEFT",
      payload: {
        clipId: "clip-1",
        trimBy: 2,
      },
    })

    const updatedClip = updatedProject.tracks[0]!.clips[0]!

    expect(updatedClip.startTime).toBe(2)
    expect(updatedClip.sourceStart).toBe(2)
    expect(updatedClip.duration).toBe(8)
  })

  test("should trim the right side of a clip", () => {
    const projectWithClip = executeCommand(sampleProject, {
      type: "ADD_CLIP",
      payload: {
        trackId: "track-1",
        clip: sampleClip,
      },
    })

    const updatedProject = executeCommand(projectWithClip, {
      type: "TRIM_CLIP_RIGHT",
      payload: {
        clipId: "clip-1",
        trimBy: 3,
      },
    })

    const updatedClip = updatedProject.tracks[0]!.clips[0]!

    expect(updatedClip.startTime).toBe(0)
    expect(updatedClip.sourceStart).toBe(0)
    expect(updatedClip.duration).toBe(7)
  })

  test("should reject trimming the entire clip from the left", () => {
    const projectWithClip = executeCommand(sampleProject, {
      type: "ADD_CLIP",
      payload: {
        trackId: "track-1",
        clip: sampleClip,
      },
    })

    expect(() =>
      executeCommand(projectWithClip, {
        type: "TRIM_CLIP_LEFT",
        payload: {
          clipId: "clip-1",
          trimBy: 10,
        },
      })
    ).toThrow("Trim amount exceeds clip duration")
  })

  test("should reject trimming the entire clip from the right", () => {
    const projectWithClip = executeCommand(sampleProject, {
      type: "ADD_CLIP",
      payload: {
        trackId: "track-1",
        clip: sampleClip,
      },
    })

    expect(() =>
      executeCommand(projectWithClip, {
        type: "TRIM_CLIP_RIGHT",
        payload: {
          clipId: "clip-1",
          trimBy: 10,
        },
      })
    ).toThrow("Trim amount exceeds clip duration")
  })

  test("should delete a clip", () => {
    const projectWithClip = executeCommand(sampleProject, {
      type: "ADD_CLIP",
      payload: {
        trackId: "track-1",
        clip: sampleClip,
      },
    })

    const updatedProject = executeCommand(projectWithClip, {
      type: "DELETE_CLIP",
      payload: {
        clipId: "clip-1",
      },
    })

    expect(updatedProject.tracks[0]!.clips).toHaveLength(0)
  })

  test("should not mutate the original project", () => {
    const updatedProject = executeCommand(sampleProject, {
      type: "ADD_CLIP",
      payload: {
        trackId: "track-1",
        clip: sampleClip,
      },
    })

    expect(sampleProject.tracks[0]!.clips).toHaveLength(0)
    expect(updatedProject.tracks[0]!.clips).toHaveLength(1)
  })

  test("should throw an error when the track does not exist", () => {
    expect(() =>
      executeCommand(sampleProject, {
        type: "ADD_CLIP",
        payload: {
          trackId: "invalid-track",
          clip: sampleClip,
        },
      })
    ).toThrow("Track not found")
  })

  test("should throw an error when moving a clip to a negative position", () => {
    expect(() =>
      executeCommand(sampleProject, {
        type: "MOVE_CLIP",
        payload: {
          clipId: "clip-1",
          startTime: -5,
        },
      })
    ).toThrow("Invalid start time")
  })
})
