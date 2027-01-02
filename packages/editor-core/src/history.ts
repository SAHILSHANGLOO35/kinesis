import type { Project } from "./types.ts"
import { executeCommand, type EditorCommand } from "./command.ts"

export class EditorHistory {
  private past: Project[] = []
  private future: Project[] = []

  private current: Project

  constructor(initialProject: Project) {
    this.current = initialProject
  }

  get project(): Project {
    return this.current
  }

  execute(command: EditorCommand): Project {
    const nextProject = executeCommand(this.current, command)

    this.past.push(this.current)
    this.current = nextProject

    this.future = []

    return this.current
  }

  undo(): Project {
    const previousProject = this.past.pop()

    if (!previousProject) {
      return this.current
    }

    this.future.push(this.current)
    this.current = previousProject

    return this.current
  }

  redo(): Project {
    const nextProject = this.future.pop()

    if (!nextProject) {
      return this.current
    }

    this.past.push(this.current)
    this.current = nextProject

    return this.current
  }

  canUndo(): boolean {
    return this.past.length > 0
  }

  canRedo(): boolean {
    return this.future.length > 0
  }
}
