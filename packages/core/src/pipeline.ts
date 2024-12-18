/**
 * Processing pipeline for agent tasks
 */

export interface PipelineStage {
  name: string;
  execute(input: unknown): Promise<unknown>;
}

export class Pipeline {
  private stages: PipelineStage[] = [];

  addStage(stage: PipelineStage): void {
    this.stages.push(stage);
  }

  async execute(input: unknown): Promise<unknown> {
    let result = input;
    for (const stage of this.stages) {
      result = await stage.execute(result);
    }
    return result;
  }
}

