/**
 * State machine for agent workflows
 */

export type State = string;
export type Event = string;

export interface StateTransition {
  from: State;
  to: State;
  event: Event;
}

export class StateMachine {
  private currentState: State;
  private transitions: Map<string, State> = new Map();

  constructor(initialState: State) {
    this.currentState = initialState;
  }

  addTransition(from: State, event: Event, to: State): void {
    this.transitions.set(`${from}:${event}`, to);
  }

  transition(event: Event): boolean {
    const key = `${this.currentState}:${event}`;
    const nextState = this.transitions.get(key);
    if (nextState) {
      this.currentState = nextState;
      return true;
    }
    return false;
  }

  getState(): State {
    return this.currentState;
  }
}

