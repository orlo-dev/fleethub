import { Component } from 'react';

/**
 * Base class for every Fleet Hub screen.
 *
 * Each screen keeps its sample data and interaction state in `state`, works out
 * everything the markup shows in `renderVals()`, and reads only from that result
 * in `render()`. This mirrors how the screens were written in the design canvas,
 * so a screen can be compared line by line with its artboard.
 *
 * The data is sample data. When real data arrives, replace the hard-coded
 * arrays in `renderVals()` with props or a data hook and keep the markup.
 */
export abstract class ScreenComponent<P = any, S = any> extends Component<P, S> {
  // Screens keep timers and other instance fields on `this`.
  [key: string]: any;

  abstract renderVals(): Record<string, any>;
}
