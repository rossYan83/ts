export let age: number = 50;
export let userName: string = 'Max';
export let toggle: boolean = true;
export let empty: null = null;
export let notInitialize: undefined = undefined;
export let callback: (a: number) => number = (a: number): number => 100 + a;

export let anything: unknown = -20;
anything = 'Text';
anything = {};

export let some: unknown = 'Text';
export let str: string;

if (typeof some === 'string') {
  str = some;
}

export const person: readonly [string, number] = ['Max', 21];

export enum LoadStatus {
  LOADING = 'LOADING',
  READY = 'READY',
}

export let stringOrNumber: string | number;
export let enabledState: 'enable' | 'disable';

export function showMessage(message: string): void {
  console.log(message);
}

export function calc(num1: number, num2: number): number {
  return num1 + num2;
}

export function customError(): never {
  throw new Error('Error');
}

export type Page = {
  title: string;
  likes: number;
  accounts: string[];
  status: 'open' | 'close';
  details?: {
    createAt: Date;
    updateAt: Date;
  };
};

export const page1: Page = {
  title: 'The awesome page',
  likes: 100,
  accounts: ['Max', 'Anton', 'Nikita'],
  status: 'open',
  details: {
    createAt: new Date('2021-01-01'),
    updateAt: new Date('2021-05-01'),
  },
};

export const page2: Page = {
  title: 'Python or Js',
  likes: 5,
  accounts: ['Alex'],
  status: 'close',
};
